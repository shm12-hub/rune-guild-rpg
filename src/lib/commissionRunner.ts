import { CommissionDefinition } from '../data/commissions';
import { pythonRunner } from './pythonRunner';
import { sqlRunner } from './sqlRunner';

export interface PatrolTurnLog {
  turn: number;
  enemyIntent: 'charge' | 'open' | 'guard';
  canCounterBefore: boolean;
  playerAction: string;
  outcome: string;
  heroHp: number;
  enemyHp: number;
}

export interface SqlVillageRow {
  village: string;
  shortage: number;
}

export interface CommissionVisualResult {
  ok: boolean;
  passed: boolean;
  headline: string;
  detail?: string;
  errorLine?: number;
  // 각 의뢰별 시각 데이터
  registry?: {
    name: string | null;
    level: number | null;
    ready: boolean | null;
    nameOk: boolean;
    levelOk: boolean;
    readyOk: boolean;
  };
  mineCart?: {
    expected: string[];
    loaded: string[];
    missing: string[];
    isVariant: boolean;
  };
  patrol?: {
    turns: PatrolTurnLog[];
    heroHp: number;
    enemyHp: number;
    won: boolean;
    usedCounter: boolean;
    hasCounterShield: boolean;
    isVariant: boolean;
    intents: ('charge' | 'open' | 'guard')[];
  };
  sqlSupply?: {
    columns: string[];
    rows: (string | number | null)[][];
    villages: SqlVillageRow[];
    datasetBPassed: boolean;
    allVillagesMeta: { village: string; region: string; stock: number; needed: number; x: number; y: number }[];
  };
  lighthouse?: {
    mode: 'basic' | 'event';
    results: Record<string, string>;
    activeKey: string;
    activeSignal: string;
  };
  htmlBoard?: {
    html: string;
    hasHeading: boolean;
    itemCount: number;
  };
  miningReport?: {
    totals: Record<string, number>;
    ranking: string[];
    expectedTotals: Record<string, number>;
    expectedRanking: string[];
  };
  javaArmory?: {
    hasClass: boolean;
    hasAvailableField: boolean;
    hasBorrow: boolean;
    hasReturn: boolean;
  };
}

const SQL_SUPPLY_DATASET_A_META = [
  { village: '북부마을', region: '북부', stock: 10, needed: 50, x: 24, y: 24 },
  { village: '동부마을', region: '동부', stock: 30, needed: 60, x: 76, y: 36 },
  { village: '서부마을', region: '서부', stock: 20, needed: 50, x: 22, y: 68 },
  { village: '남부마을', region: '남부', stock: 45, needed: 40, x: 64, y: 76 },
];

const SQL_SETUP_A = `
CREATE TABLE VILLAGE_SUPPLY (
  village TEXT,
  region TEXT,
  stock INTEGER,
  needed INTEGER
);
INSERT INTO VILLAGE_SUPPLY VALUES
  ('북부마을', '북부', 10, 50),
  ('동부마을', '동부', 30, 60),
  ('서부마을', '서부', 20, 50),
  ('남부마을', '남부', 45, 40);
`;

const SQL_SETUP_B = `
CREATE TABLE VILLAGE_SUPPLY (
  village TEXT,
  region TEXT,
  stock INTEGER,
  needed INTEGER
);
INSERT INTO VILLAGE_SUPPLY VALUES
  ('안개촌', '서부', 5, 35),
  ('솔밭촌', '북부', 15, 45),
  ('모래촌', '남부', 10, 20),
  ('강변촌', '동부', 50, 40);
`;

function formatPyError(err: { type: string; message: string; line: number } | null): {
  headline: string;
  errorLine: number;
} {
  if (!err) return { headline: '실행 중 오류가 발생했어요.', errorLine: 1 };
  const line = Math.max(1, err.line || 1);
  if (err.type === 'SyntaxError') {
    return {
      headline: `${line}번째 줄 문법(괄호 · 콜론 · 따옴표)을 확인해 보세요.`,
      errorLine: line,
    };
  }
  if (err.type === 'IndentationError') {
    return {
      headline: `${line}번째 줄의 앞쪽 들여쓰기(스페이스 4칸)를 맞춰 주세요.`,
      errorLine: line,
    };
  }
  if (err.type === 'NameError') {
    return {
      headline: `${line}번째 줄에 정의되지 않은 이름(오타 또는 따옴표 누락)이 있어요.`,
      errorLine: line,
    };
  }
  return {
    headline: `${line}번째 줄 실행 오류: ${err.message}`,
    errorLine: line,
  };
}

function runJsPatrolSimulation(
  code: string,
  intents: ('charge' | 'open' | 'guard')[],
  hasCounterShield: boolean
): {
  ok: boolean;
  error?: string;
  turns: PatrolTurnLog[];
  heroHp: number;
  enemyHp: number;
  won: boolean;
  usedCounter: boolean;
} {
  try {
    const factory = new Function(
      `${code}\nreturn typeof decide === 'function' ? decide : null;`
    ) as () => ((intent: string, canCounter: boolean) => unknown) | null;
    const fn = factory();
    if (!fn) {
      return {
        ok: false,
        error: 'decide(enemyIntent, canCounter) 함수를 찾을 수 없어요.',
        turns: [],
        heroHp: 3,
        enemyHp: 2,
        won: false,
        usedCounter: false,
      };
    }

    let canCounter = false;
    let heroHp = 3;
    let enemyHp = 2;
    let usedCounter = false;
    const turns: PatrolTurnLog[] = [];

    for (let i = 0; i < intents.length; i++) {
      if (heroHp <= 0 || enemyHp <= 0) break;
      const intent = intents[i];
      const ccBefore = canCounter;
      const rawAct = fn(intent, ccBefore);
      const act = String(rawAct ?? 'none').trim().toLowerCase();
      let outcome = '';
      canCounter = false;

      if (act === 'counter') {
        if (hasCounterShield && ccBefore) {
          enemyHp = Math.max(0, enemyHp - 2);
          usedCounter = true;
          outcome = '방패 반격 성공! 돌갑옷을 단번에 부쉈어요 (-2 HP)';
        } else if (intent === 'charge') {
          heroHp = Math.max(0, heroHp - 1);
          outcome = '반격 준비가 안 된 상태에서 돌진을 맞았어요 (-1 HP)';
        } else {
          outcome = '반격 조건이 맞지 않아 빗나갔어요';
        }
      } else if (intent === 'charge') {
        if (act === 'defend') {
          if (hasCounterShield) {
            canCounter = true;
            outcome = '돌진 방어 성공! 다음 턴 방패 반격 가능';
          } else {
            outcome = '돌진 방어 성공! 피해를 막았어요';
          }
        } else {
          heroHp = Math.max(0, heroHp - 1);
          outcome = '돌진을 막지 못해 피해를 입었어요 (-1 HP)';
        }
      } else if (intent === 'open') {
        if (act === 'attack') {
          enemyHp = Math.max(0, enemyHp - 1);
          outcome = '열린 갑옷 틈에 공격 명중! (-1 HP)';
        } else {
          outcome = '공격 기회를 놓쳤어요';
        }
      } else {
        if (act === 'wait') {
          outcome = '방어 태세를 보며 침착하게 대기했어요';
        } else if (act === 'attack') {
          heroHp = Math.max(0, heroHp - 1);
          outcome = '단단한 갑옷에 공격이 튕겨 반격을 맞았어요 (-1 HP)';
        } else {
          outcome = '방어 자세로 턴을 넘겼어요';
        }
      }

      turns.push({
        turn: i + 1,
        enemyIntent: intent,
        canCounterBefore: ccBefore,
        playerAction: act,
        outcome,
        heroHp,
        enemyHp,
      });
    }

    return {
      ok: true,
      turns,
      heroHp,
      enemyHp,
      won: enemyHp <= 0 && heroHp > 0,
      usedCounter,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : String(err),
      turns: [],
      heroHp: 3,
      enemyHp: 2,
      won: false,
      usedCounter: false,
    };
  }
}

export async function runCommissionCode(
  commission: CommissionDefinition,
  code: string,
  options: {
    isSubmit: boolean;
    variantMode: boolean;
    hasCounterShield: boolean;
  }
): Promise<CommissionVisualResult> {
  // 1) Python 모험가 등록증 발급
  if (commission.kind === 'py_registry') {
    const res = await pythonRunner.executeCommission(code, 'py_registry');
    if (!res.ok) {
      const f = formatPyError(res.error);
      return { ok: false, passed: false, headline: f.headline, errorLine: f.errorLine };
    }
    const d = res.data as {
      name: string | null;
      level: number | null;
      ready: boolean | null;
      nameIsStr: boolean;
      levelIsInt: boolean;
      readyIsBool: boolean;
    };
    const passed = Boolean(d.nameIsStr && d.levelIsInt && d.readyIsBool && d.ready === true);
    const missing: string[] = [];
    if (!d.nameIsStr) missing.push('이름(name 문자열)');
    if (!d.levelIsInt) missing.push('레벨(level 1 이상 정수)');
    if (!d.readyIsBool) missing.push('출동 가능 여부(ready True/False)');
    else if (d.ready !== true) missing.push('ready를 True(출동 가능)로 변경');

    return {
      ok: true,
      passed,
      headline: passed
        ? `${d.name} 모험가 등록증이 정상 발급됐어요!`
        : `등록증을 완성하려면 ${missing.join(', ')}이(가) 필요해요.`,
      detail: passed
        ? '내가 작성한 변수 값과 자료형이 등록증에 정확히 반영됐습니다.'
        : '오른쪽 등록증 카드에서 비어 있거나 조건이 다른 항목을 확인해 보세요.',
      registry: {
        name: d.name,
        level: d.level,
        ready: d.ready,
        nameOk: d.nameIsStr,
        levelOk: d.levelIsInt,
        readyOk: d.readyIsBool && d.ready === true,
      },
    };
  }

  // 2) Python 멈춘 광산 수레
  if (commission.kind === 'py_mine_cart') {
    const primaryCargos = options.variantMode
      ? ['금광석', '마력석', '루비', '흑요석']
      : ['철광석', '석탄', '수정'];
    const res1 = await pythonRunner.executeCommission(code, 'py_mine_cart', {
      cargos: primaryCargos,
    });
    if (!res1.ok) {
      const f = formatPyError(res1.error);
      return { ok: false, passed: false, headline: f.headline, errorLine: f.errorLine };
    }
    const loaded = (res1.data.loaded as string[]) ?? [];
    const expected = primaryCargos;
    const missing = expected.filter((item, idx) => loaded[idx] !== item);
    const orderMatch =
      loaded.length === expected.length && expected.every((item, idx) => loaded[idx] === item);

    let passed = orderMatch;
    let altFailDetail: string | undefined;

    // 제출 시 다른 화물 목록(합성 2세트)에서도 동작하는지 검사 (하드코딩 방지!)
    if (options.isSubmit && orderMatch) {
      const altCargos = ['은광석', '에메랄드', '사파이어', '다이아'];
      const res2 = await pythonRunner.executeCommission(code, 'py_mine_cart', {
        cargos: altCargos,
      });
      const altLoaded = (res2.data.loaded as string[]) ?? [];
      const altOk =
        res2.ok &&
        altLoaded.length === altCargos.length &&
        altCargos.every((item, idx) => altLoaded[idx] === item);
      if (!altOk) {
        passed = false;
        altFailDetail =
          '화물 목록이 바뀌었을 때도 동작해야 해요! 고정된 이름 대신 for item in cargos:로 작성해 보세요.';
      }
    }

    const matchedPrefix = expected.filter((item, idx) => loaded[idx] === item).length;
    const firstMissing = expected.find((item, idx) => loaded[idx] !== item);

    return {
      ok: true,
      passed,
      headline: passed
        ? '모든 화물이 순서대로 실려 광산 수레가 출발했어요!'
        : altFailDetail
        ? '화물 목록이 달라졌을 때 적재에 실패했어요.'
        : loaded.length < expected.length
        ? `화물 ${expected.length}개 중 ${matchedPrefix}개 적재. ${
            firstMissing ? `다음 화물('${firstMissing}')이 남았어요.` : '남은 화물을 실어 주세요.'
          }`
        : `적재 순서나 개수가 달라요 (${loaded.length}개 실림 / 목표 ${expected.length}개).`,
      detail: altFailDetail,
      mineCart: {
        expected,
        loaded,
        missing,
        isVariant: options.variantMode,
      },
    };
  }

  // 3) Python 돌갑옷 순찰대 (턴제 예고 전투 + 대장간 반격 방패 + 행동 순서 변형)
  if (commission.kind === 'py_patrol') {
    const primaryIntents: ('charge' | 'open' | 'guard')[] = options.variantMode
      ? ['guard', 'charge', 'open', 'charge', 'open']
      : ['charge', 'open', 'guard', 'open'];
    const res1 = await pythonRunner.executeCommission(code, 'py_patrol', {
      intents: primaryIntents,
      hasCounterShield: options.hasCounterShield,
    });
    if (!res1.ok) {
      const f = formatPyError(res1.error);
      return { ok: false, passed: false, headline: f.headline, errorLine: f.errorLine };
    }
    if (!res1.data.hasFunction) {
      return {
        ok: true,
        passed: false,
        headline: 'decide(enemy_intent, can_counter) 함수를 작성해 주세요.',
      };
    }

    const turns = (res1.data.turns as PatrolTurnLog[]) ?? [];
    const wonPrimary = Boolean(res1.data.won);
    const usedCounter = Boolean(res1.data.usedCounter);
    let passed = wonPrimary;
    let detail: string | undefined;

    // 제출 시 적 행동 순서가 바뀐 2번째 패턴도 함께 검증 (고정 순서 하드코딩 방지)
    if (options.isSubmit && wonPrimary) {
      const shuffledIntents: ('charge' | 'open' | 'guard')[] = [
        'open',
        'guard',
        'charge',
        'charge',
        'open',
      ];
      const res2 = await pythonRunner.executeCommission(code, 'py_patrol', {
        intents: shuffledIntents,
        hasCounterShield: options.hasCounterShield,
      });
      if (!res2.ok || !res2.data.won) {
        passed = false;
        detail = '적의 행동 순서가 바뀌었을 때 패배했어요! 턴 번호 대신 enemy_intent 조건문으로 대응해 보세요.';
      }
    }

    if (passed) {
      detail = usedCounter
        ? '대장간 반격 방패로 방어 후 코드 반격("counter")까지 성공시켰어요!'
        : options.hasCounterShield
        ? '승리했어요! 강화 방패를 장착 중이니 다음엔 can_counter가 True일 때 "counter"도 써볼 수 있어요.'
        : '적의 예고를 읽고 조건에 맞게 대응해 돌갑옷 순찰대를 제압했어요.';
    } else if (!detail) {
      const failedTurn = turns.find((t) => t.outcome.includes('-1 HP') || t.outcome.includes('놓쳤'));
      detail = failedTurn
        ? `${failedTurn.turn}턴(${failedTurn.enemyIntent})에서 '${failedTurn.playerAction}'을 선택했어요: ${failedTurn.outcome}`
        : '돌갑옷 순찰대의 HP를 0으로 만들지 못했어요. "open" 예고일 때 "attack"을 반환해 보세요.';
    }

    return {
      ok: true,
      passed,
      headline: passed
        ? '돌갑옷 순찰대 제압 완료!'
        : '전투에서 승리하지 못했어요. 턴별 전술 로그를 확인해 보세요.',
      detail,
      patrol: {
        turns,
        heroHp: Number(res1.data.heroHp ?? 0),
        enemyHp: Number(res1.data.enemyHp ?? 0),
        won: wonPrimary,
        usedCounter,
        hasCounterShield: options.hasCounterShield,
        isVariant: options.variantMode,
        intents: primaryIntents,
      },
    };
  }

  // 4) JavaScript 돌갑옷 순찰대 (Python -> JS 크로스 언어 복습)
  if (commission.kind === 'js_patrol') {
    const primaryIntents: ('charge' | 'open' | 'guard')[] = options.variantMode
      ? ['guard', 'charge', 'open', 'charge', 'open']
      : ['charge', 'open', 'guard', 'open'];
    const sim1 = runJsPatrolSimulation(code, primaryIntents, options.hasCounterShield);
    if (!sim1.ok) {
      return {
        ok: false,
        passed: false,
        headline: `JavaScript 실행 오류: ${sim1.error}`,
        errorLine: 1,
      };
    }

    let passed = sim1.won;
    let detail: string | undefined;

    if (options.isSubmit && sim1.won) {
      const sim2 = runJsPatrolSimulation(
        code,
        ['open', 'guard', 'charge', 'charge', 'open'],
        options.hasCounterShield
      );
      if (!sim2.ok || !sim2.won) {
        passed = false;
        detail = '적 행동 순서가 바뀌었을 때 실패했어요! enemyIntent 조건 분기로 작성해 보세요.';
      }
    }

    if (passed) {
      detail = sim1.usedCounter
        ? 'Python 전술을 JavaScript로 완벽히 옮기고 방패 반격까지 성공했어요!'
        : 'Python에서 짠 조건문 전술을 JavaScript로 깔끔하게 옮겨 제압했어요!';
    } else if (!detail) {
      const failedTurn = sim1.turns.find(
        (t) => t.outcome.includes('-1 HP') || t.outcome.includes('놓쳤')
      );
      detail = failedTurn
        ? `${failedTurn.turn}턴(${failedTurn.enemyIntent})에서 '${failedTurn.playerAction}' 선택: ${failedTurn.outcome}`
        : '상대 HP를 0으로 만들지 못했어요. "open"일 때 "attack"을 반환해 보세요.';
    }

    return {
      ok: true,
      passed,
      headline: passed
        ? 'JS 전술 이식 성공! 돌갑옷 순찰대 제압!'
        : '전술을 조금 더 다듬어 다시 실행해 보세요.',
      detail,
      patrol: {
        turns: sim1.turns,
        heroHp: sim1.heroHp,
        enemyHp: sim1.enemyHp,
        won: sim1.won,
        usedCounter: sim1.usedCounter,
        hasCounterShield: options.hasCounterShield,
        isVariant: options.variantMode,
        intents: primaryIntents,
      },
    };
  }

  // 5) SQL 보급 마차 출동 (합성 데이터 2세트 검증 + 동률 시 village ASC)
  if (commission.kind === 'sql_supply') {
    const resA = await sqlRunner.executeCustom(code, SQL_SETUP_A);
    if (!resA.ok) {
      return {
        ok: false,
        passed: false,
        headline: resA.friendlyHint || `SQL 오류: ${resA.error}`,
      };
    }

    const expectedA: [string, number][] = [
      ['북부마을', 40],
      ['동부마을', 30],
      ['서부마을', 30],
    ];
    const expectedB: [string, number][] = [
      ['솔밭촌', 30],
      ['안개촌', 30],
      ['모래촌', 10],
    ];

    const matchRows = (rows: (string | number | null)[][], exp: [string, number][]) =>
      rows.length === exp.length &&
      exp.every(
        (e, idx) => String(rows[idx]?.[0] ?? '') === e[0] && Number(rows[idx]?.[1]) === e[1]
      );

    const aOk = matchRows(resA.rows, expectedA);
    const resB = await sqlRunner.executeCustom(code, SQL_SETUP_B);
    const bOk = resB.ok && matchRows(resB.rows, expectedB);

    const villages: SqlVillageRow[] = resA.rows.map((r) => ({
      village: String(r[0] ?? ''),
      shortage: Number(r[1] ?? 0),
    }));

    const passed = aOk && bOk;
    let headline = '재고 부족 마을 조회 및 정렬 완료! 지도에서 첫 출동 마을을 선택해 보세요.';
    let detail = '합성 데이터 2세트 모두 부족량 내림차순 · 동률 시 마을명 오름차순으로 통과했습니다.';

    if (!aOk) {
      headline = '조회 결과가 목표와 달라요. 재고 부족(stock < needed)과 정렬 순서를 확인해 보세요.';
      detail =
        '기대 순서(1세트): 북부마을(40) → 동부마을(30) → 서부마을(30). 동률일 때 village ASC 정렬이 필요해요.';
    } else if (!bOk) {
      headline = '2번째 데이터셋에서 동률 정렬이 어긋났어요!';
      detail =
        'ORDER BY shortage DESC, village ASC 처럼 부족량이 같을 때의 마을명 오름차순 정렬을 명시해 주세요.';
    }

    return {
      ok: true,
      passed,
      headline,
      detail,
      sqlSupply: {
        columns: resA.columns,
        rows: resA.rows,
        villages,
        datasetBPassed: bOk,
        allVillagesMeta: SQL_SUPPLY_DATASET_A_META,
      },
    };
  }

  // 6) JavaScript 안개 낀 등대 (입문: 신호 판단 / 초급: 버튼 연결)
  if (commission.kind === 'js_lighthouse_basic' || commission.kind === 'js_lighthouse_event') {
    const isEvent = commission.kind === 'js_lighthouse_event';
    const fnName = isEvent ? 'handleButton' : 'getSignal';
    const expectedMap: Record<string, string> = isEvent
      ? { 'btn-fog': 'amber', 'btn-storm': 'red', 'btn-clear': 'white' }
      : { fog: 'amber', storm: 'red', clear: 'white' };

    try {
      const factory = new Function(
        `${code}\nreturn typeof ${fnName} === 'function' ? ${fnName} : null;`
      ) as () => ((arg: string) => unknown) | null;
      const fn = factory();
      if (!fn) {
        return {
          ok: false,
          passed: false,
          headline: `${fnName}() 함수를 찾을 수 없어요.`,
        };
      }
      const results: Record<string, string> = {};
      const wrongKeys: string[] = [];
      for (const [k, exp] of Object.entries(expectedMap)) {
        const got = String(fn(k) ?? '').trim().toLowerCase();
        results[k] = got;
        if (got !== exp) wrongKeys.push(`${k}(기대: ${exp}, 결과: ${got || '없음'})`);
      }
      const passed = wrongKeys.length === 0;
      const firstKey = Object.keys(expectedMap)[0];

      return {
        ok: true,
        passed,
        headline: passed
          ? isEvent
            ? '등대 제어판 버튼과 신호가 모두 정확히 연결됐어요!'
            : '모든 날씨에 맞는 등대 신호가 정확히 점등됐어요!'
          : `일부 조건의 신호가 달라요: ${wrongKeys.join(', ')}`,
        detail: passed
          ? '오른쪽 등대 제어판에서 날씨나 버튼을 직접 눌러 불빛 변화를 확인해 보세요.'
          : '모든 분기("fog"→"amber", "storm"→"red", "clear"→"white")를 확인해 보세요.',
        lighthouse: {
          mode: isEvent ? 'event' : 'basic',
          results,
          activeKey: firstKey,
          activeSignal: results[firstKey] || 'white',
        },
      };
    } catch (err) {
      return {
        ok: false,
        passed: false,
        headline: `JavaScript 문법/실행 오류: ${err instanceof Error ? err.message : String(err)}`,
      };
    }
  }

  // 7) HTML·CSS 길드 공고판 복구
  if (commission.kind === 'html_noticeboard') {
    const parser = new DOMParser();
    const doc = parser.parseFromString(code, 'text/html');
    const h1 = doc.querySelector('h1');
    const items = Array.from(doc.querySelectorAll('ul li')).filter(
      (el) => (el.textContent || '').trim().length > 0
    );
    const hasHeading = Boolean(h1 && (h1.textContent || '').trim().length > 0);
    const passed = hasHeading && items.length >= 3;

    return {
      ok: true,
      passed,
      headline: passed
        ? '길드 공고판 구조와 목록이 깔끔하게 복구됐어요!'
        : !hasHeading
        ? '<h1> 태그로 공고판 제목을 적어 주세요.'
        : `공고 항목(<li>)이 현재 ${items.length}개예요. 3개 이상 채워 주세요.`,
      detail: passed
        ? '오른쪽 실시간 미리보기에서 복구된 길드 공고판을 확인할 수 있습니다.'
        : '<ul> 안에 <li>공고 내용</li> 줄을 추가하고 다시 실행해 보세요.',
      htmlBoard: {
        html: code,
        hasHeading,
        itemCount: items.length,
      },
    };
  }

  // 8) Python Lib 채굴 보고서
  if (commission.kind === 'py_mining_report') {
    const primaryRecords: [string, number][] = options.variantMode
      ? [
          ['서부', 55],
          ['북부', 30],
          ['서부', 20],
          ['동부', 80],
          ['북부', 45],
        ]
      : [
          ['북부', 40],
          ['동부', 25],
          ['북부', 35],
          ['남부', 60],
          ['동부', 50],
        ];
    const calcExpected = (recs: [string, number][]) => {
      const t: Record<string, number> = {};
      for (const [z, a] of recs) t[z] = (t[z] ?? 0) + a;
      const r = Object.keys(t).sort((a, b) => (t[b] !== t[a] ? t[b] - t[a] : a.localeCompare(b)));
      return { t, r };
    };
    const exp1 = calcExpected(primaryRecords);
    const res1 = await pythonRunner.executeCommission(code, 'py_mining_report', {
      records: primaryRecords,
    });
    if (!res1.ok) {
      const f = formatPyError(res1.error);
      return { ok: false, passed: false, headline: f.headline, errorLine: f.errorLine };
    }
    const totals = (res1.data.totals as Record<string, number>) ?? {};
    const ranking = (res1.data.ranking as string[]) ?? [];

    const totalsOk =
      Object.keys(exp1.t).length === Object.keys(totals).length &&
      Object.keys(exp1.t).every((k) => totals[k] === exp1.t[k]);
    const rankingOk =
      ranking.length === exp1.r.length && exp1.r.every((z, idx) => ranking[idx] === z);

    let passed = totalsOk && rankingOk;
    let detail: string | undefined;

    if (options.isSubmit && passed) {
      const altRecs: [string, number][] = [
        ['중앙', 90],
        ['북부', 20],
        ['남부', 90],
      ];
      const exp2 = calcExpected(altRecs);
      const res2 = await pythonRunner.executeCommission(code, 'py_mining_report', {
        records: altRecs,
      });
      const r2 = (res2.data.ranking as string[]) ?? [];
      const altOk = res2.ok && r2.length === exp2.r.length && exp2.r.every((z, i) => r2[i] === z);
      if (!altOk) {
        passed = false;
        detail = '다른 채굴 데이터에서 순위가 달라졌어요! totals 값 내림차순, 동률 시 이름순으로 정렬해 보세요.';
      }
    }

    return {
      ok: true,
      passed,
      headline: passed
        ? '구역별 채굴 보고서 집계와 순위가 정확히 갱신됐어요!'
        : !totalsOk
        ? '구역별 합계(totals)가 실제 채굴량 합과 달라요.'
        : '채굴량 순위(ranking) 정렬 순서를 확인해 보세요.',
      detail:
        detail ??
        (passed
          ? '내가 계산한 값으로 길드 채굴 보고서가 업데이트됐습니다.'
          : `기대 순위: ${exp1.r.join(' → ')} (동률 시 구역명 오름차순)`),
      miningReport: {
        totals,
        ranking,
        expectedTotals: exp1.t,
        expectedRanking: exp1.r,
      },
    };
  }

  // 9) Java 길드 장비 보급창 (정적 구조·규칙 검증)
  if (commission.kind === 'java_armory') {
    const hasClass = /\bclass\s+Equipment\b/.test(code);
    const hasAvailableField = /\bboolean\s+available\b/.test(code);
    const hasBorrow = /\bborrow\s*\(\s*\)/.test(code) && /available\s*=\s*false/.test(code);
    const hasReturn = /\breturnItem\s*\(\s*\)/.test(code) && /available\s*=\s*true/.test(code);
    const passed = hasClass && hasAvailableField && hasBorrow && hasReturn;

    const missing: string[] = [];
    if (!hasClass) missing.push('Equipment 클래스');
    if (!hasAvailableField) missing.push('boolean available 필드');
    if (!hasBorrow) missing.push('borrow() 대여(available = false)');
    if (!hasReturn) missing.push('returnItem() 반납(available = true)');

    return {
      ok: true,
      passed,
      headline: passed
        ? '장비 대여·반납 규칙 구조 검증을 통과했어요!'
        : `누락된 규칙이 있어요: ${missing.join(', ')}`,
      detail:
        '안내: 현재 Java 의뢰는 JVM 실행 대신 코드 구조·메서드 규칙을 정적으로 검증합니다.',
      javaArmory: {
        hasClass,
        hasAvailableField,
        hasBorrow,
        hasReturn,
      },
    };
  }

  return {
    ok: false,
    passed: false,
    headline: '지원하지 않는 의뢰 형식입니다.',
  };
}
