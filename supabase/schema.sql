-- ============================================================
-- 룬길드 (RuneGuild) — 도트 RPG 학습 앱 Supabase Postgres 스키마
-- 모든 테이블 RLS 활성화 + 사용자 본인(auth.uid()) 전용 정책
-- ============================================================

-- 1) 모험가 프로필 (경험치, 코인, 보물 상자, 장착 치장템, 환경 설정)
create table if not exists public.rpg_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  adventurer_name text not null default '수습 모험가',
  xp integer not null default 0 check (xp >= 0),
  coins integer not null default 40 check (coins >= 0),
  chests jsonb not null default '{"normal":1,"mid_boss":0,"stage_boss":0}'::jsonb,
  equipped jsonb not null default '{"outfit":"outfit_tunic","headgear":null,"handProp":null,"companion":null,"background":"bg_forest_camp","effect":null}'::jsonb,
  settings jsonb not null default '{"soundEnabled":true,"soundVolume":0.35,"reducedMotion":false,"fontSize":"md","theme":"guild_dark"}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2) 보유 치장 아이템 (중복 보유 방지 PK)
create table if not exists public.rpg_owned_items (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_id text not null,
  acquired_via text not null default 'shop', -- 'starter' | 'shop' | 'boss' | 'achievement'
  acquired_at timestamptz not null default now(),
  primary key (user_id, item_id)
);

-- 3) 퀘스트 진도 · 작성 중인 코드 자동 저장 · 복습 상태
create table if not exists public.rpg_quest_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  quest_id text not null,
  status text not null default 'not_started'
    check (status in ('not_started', 'assisted_clear', 'solo_clear', 'review_cleared', 'needs_review')),
  draft_code text not null default '',
  max_hint_level smallint not null default 0 check (max_hint_level between 0 and 4),
  manual_review_flag boolean not null default false,
  attempts integer not null default 0,
  wrong_submissions integer not null default 0,
  first_cleared_at timestamptz,
  last_submitted_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, quest_id)
);

-- 4) 보상 지급 멱등 원장 (중복 클릭·재실행 시 이중 지급 방지)
create table if not exists public.rpg_reward_ledger (
  user_id uuid not null references auth.users(id) on delete cascade,
  reward_key text not null, -- 예: 'first_clear:1-1', 'solo_upgrade:1-1', 'boss_drop:1-5', 'review:1-3:2026-12-02'
  xp_delta integer not null default 0,
  coin_delta integer not null default 0,
  granted_at timestamptz not null default now(),
  primary key (user_id, reward_key)
);

-- 5) 제출 이력 (실행 오류가 아닌 정식 제출 기록)
create table if not exists public.rpg_submissions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  quest_id text not null,
  is_variant boolean not null default false,
  passed boolean not null,
  hint_level_used smallint not null default 0,
  code text not null,
  feedback text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_rpg_submissions_user_created
  on public.rpg_submissions (user_id, created_at desc);

create index if not exists idx_rpg_quest_progress_user_status
  on public.rpg_quest_progress (user_id, status);

-- ============================================================
-- Row Level Security (RLS) 정책 — 전 테이블 필수 활성화
-- ============================================================
alter table public.rpg_profiles enable row level security;
alter table public.rpg_owned_items enable row level security;
alter table public.rpg_quest_progress enable row level security;
alter table public.rpg_reward_ledger enable row level security;
alter table public.rpg_submissions enable row level security;

-- rpg_profiles
create policy "rpg_profiles_select_own" on public.rpg_profiles
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "rpg_profiles_insert_own" on public.rpg_profiles
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "rpg_profiles_update_own" on public.rpg_profiles
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- rpg_owned_items
create policy "rpg_owned_items_select_own" on public.rpg_owned_items
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "rpg_owned_items_insert_own" on public.rpg_owned_items
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "rpg_owned_items_update_own" on public.rpg_owned_items
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- rpg_quest_progress
create policy "rpg_quest_progress_select_own" on public.rpg_quest_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "rpg_quest_progress_insert_own" on public.rpg_quest_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "rpg_quest_progress_update_own" on public.rpg_quest_progress
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- rpg_reward_ledger
create policy "rpg_reward_ledger_select_own" on public.rpg_reward_ledger
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "rpg_reward_ledger_insert_own" on public.rpg_reward_ledger
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "rpg_reward_ledger_update_own" on public.rpg_reward_ledger
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- rpg_submissions
create policy "rpg_submissions_select_own" on public.rpg_submissions
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "rpg_submissions_insert_own" on public.rpg_submissions
  for insert to authenticated with check ((select auth.uid()) = user_id);

-- ============================================================
-- 원자적 상점 구매 RPC (SECURITY INVOKER — RLS 준수)
-- 코인 차감 + 아이템 지급을 단일 트랜잭션으로 처리
-- ============================================================
create or replace function public.rpg_purchase_item(
  p_item_id text,
  p_price integer
)
returns jsonb
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_coins integer;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'reason', 'not_authenticated');
  end if;

  if exists (
    select 1 from public.rpg_owned_items
    where user_id = v_uid and item_id = p_item_id
  ) then
    return jsonb_build_object('ok', false, 'reason', 'already_owned');
  end if;

  select coins into v_coins
  from public.rpg_profiles
  where user_id = v_uid
  for update;

  if v_coins is null or v_coins < p_price then
    return jsonb_build_object('ok', false, 'reason', 'insufficient_coins');
  end if;

  update public.rpg_profiles
  set coins = coins - p_price, updated_at = now()
  where user_id = v_uid;

  insert into public.rpg_owned_items (user_id, item_id, acquired_via)
  values (v_uid, p_item_id, 'shop');

  return jsonb_build_object('ok', true, 'coins', v_coins - p_price);
end;
$$;
