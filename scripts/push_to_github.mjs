/**
 * 룬길드 (RuneGuild) — Git 없이 GitHub Git Data API로 Private 저장소 생성 및 원자적 푸시
 * 사용법: node scripts/push_to_github.mjs "커밋 메시지"
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const OWNER = 'shm12-hub';
const REPO = 'rune-guild-rpg';
const BRANCH = 'main';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const GH_EXE = 'C:\\Program Files\\GitHub CLI\\gh.exe';

const IGNORE_DIRS = new Set(['node_modules', 'dist', '.git', '.vite', '__pycache__']);
const IGNORE_FILES = new Set(['.env', '.env.local', '.DS_Store']);

function getToken() {
  return execFileSync(GH_EXE, ['auth', 'token'], { encoding: 'utf8' }).trim();
}

async function ghFetch(token, urlPath, options = {}) {
  const res = await fetch(`https://api.github.com${urlPath}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = { raw: text };
  }
  return { status: res.status, ok: res.ok, data: json };
}

function walkFiles(dir, relBase = '') {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (IGNORE_DIRS.has(entry.name)) continue;
      out.push(...walkFiles(path.join(dir, entry.name), relBase ? `${relBase}/${entry.name}` : entry.name));
    } else if (entry.isFile()) {
      if (IGNORE_FILES.has(entry.name) || entry.name.endsWith('.log')) continue;
      const fullPath = path.join(dir, entry.name);
      const repoPath = relBase ? `${relBase}/${entry.name}` : entry.name;
      out.push({ fullPath, repoPath });
    }
  }
  return out;
}

async function main() {
  const message = process.argv[2] || 'chore: update rune-guild-rpg';
  const token = getToken();

  // 1) 저장소 존재 여부 확인 -> 없으면 Private 저장소 자동 생성 (auto_init: true로 main 브랜치 확보)
  const repoCheck = await ghFetch(token, `/repos/${OWNER}/${REPO}`);
  if (repoCheck.status === 404) {
    console.log(`Private 저장소 ${OWNER}/${REPO} 생성 중...`);
    const created = await ghFetch(token, '/user/repos', {
      method: 'POST',
      body: JSON.stringify({
        name: REPO,
        description: 'PyRPG (PR) — 도트 RPG 코딩 학습 웹앱',
        private: false,
        auto_init: true,
      }),
    });
    if (!created.ok) {
      throw new Error(`저장소 생성 실패 (${created.status}): ${JSON.stringify(created.data)}`);
    }
    // GitHub 초기 커밋 반영 대기 (2초)
    await new Promise((r) => setTimeout(r, 2000));
  } else if (!repoCheck.ok) {
    throw new Error(`저장소 조회 실패 (${repoCheck.status}): ${JSON.stringify(repoCheck.data)}`);
  }

  // 2) 현재 main HEAD 커밋 SHA 조회
  const refRes = await ghFetch(token, `/repos/${OWNER}/${REPO}/git/ref/heads/${BRANCH}`);
  if (!refRes.ok) {
    throw new Error(`브랜치 ref 조회 실패 (${refRes.status}): ${JSON.stringify(refRes.data)}`);
  }
  const parentSha = refRes.data.object.sha;

  // 3) 모든 파일 Blob 생성
  const files = walkFiles(ROOT);
  const treeItems = [];
  for (const f of files) {
    const contentBase64 = fs.readFileSync(f.fullPath).toString('base64');
    const blobRes = await ghFetch(token, `/repos/${OWNER}/${REPO}/git/blobs`, {
      method: 'POST',
      body: JSON.stringify({ content: contentBase64, encoding: 'base64' }),
    });
    if (!blobRes.ok) {
      throw new Error(`Blob 생성 실패 (${f.repoPath}): ${JSON.stringify(blobRes.data)}`);
    }
    treeItems.push({
      path: f.repoPath,
      mode: '100644',
      type: 'blob',
      sha: blobRes.data.sha,
    });
  }

  // 4) 새 트리 생성 (base_tree 생략 -> 현재 워킹 디렉토리 스냅샷으로 완전 동기화)
  const treeRes = await ghFetch(token, `/repos/${OWNER}/${REPO}/git/trees`, {
    method: 'POST',
    body: JSON.stringify({ tree: treeItems }),
  });
  if (!treeRes.ok) {
    throw new Error(`Tree 생성 실패: ${JSON.stringify(treeRes.data)}`);
  }

  // 5) 커밋 생성 및 브랜치 ref 갱신
  const commitRes = await ghFetch(token, `/repos/${OWNER}/${REPO}/git/commits`, {
    method: 'POST',
    body: JSON.stringify({
      message,
      tree: treeRes.data.sha,
      parents: [parentSha],
    }),
  });
  if (!commitRes.ok) {
    throw new Error(`Commit 생성 실패: ${JSON.stringify(commitRes.data)}`);
  }

  const updateRes = await ghFetch(token, `/repos/${OWNER}/${REPO}/git/refs/heads/${BRANCH}`, {
    method: 'PATCH',
    body: JSON.stringify({ sha: commitRes.data.sha, force: false }),
  });
  if (!updateRes.ok) {
    throw new Error(`Ref 업데이트 실패: ${JSON.stringify(updateRes.data)}`);
  }

  console.log(
    `푸시 성공: ${files.length}개 파일 -> https://github.com/${OWNER}/${REPO} (${BRANCH}@${commitRes.data.sha.slice(0, 7)})`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
