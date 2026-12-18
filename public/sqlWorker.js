/* global importScripts, initSqlJs */

let SQL = null;
let loadingPromise = null;

/**
 * 룬길드 SQL 실습 공용 스키마 (실제 수업 LG_DB + 수강생/성적표 구조 1:1 대응)
 * 매 실행마다 깨끗한 메모리 DB로 초기화되어 DDL/DML 재실행 일관성 100% 보장
 */
const BASE_SCHEMA_SQL = `
CREATE VIEW DUAL AS SELECT 'X' AS DUMMY;

CREATE TABLE GUILD_DEPT (
  DEPT_ID TEXT PRIMARY KEY,
  DEPT_NAME TEXT NOT NULL,
  REGION TEXT
);

CREATE TABLE GUILD_MEMBER (
  MEMBER_ID TEXT PRIMARY KEY,
  MEMBER_NAME TEXT NOT NULL,
  DEPT_ID TEXT,
  JOB_TITLE TEXT,
  GENDER TEXT,
  BIRTH_DATE TEXT,
  HIRE_DATE TEXT,
  RETIRE_YN TEXT,
  RETIRED_AT TEXT,
  GOLD_SALARY INTEGER
);

CREATE TABLE GUILD_ITEM (
  ITEM_ID TEXT PRIMARY KEY,
  ITEM_NAME TEXT NOT NULL,
  CATEGORY TEXT,
  PRICE INTEGER,
  STOCK_QTY INTEGER
);

CREATE TABLE GUILD_ORDER (
  ORDER_ID TEXT PRIMARY KEY,
  MEMBER_ID TEXT,
  ITEM_ID TEXT,
  ORDER_PRICE INTEGER,
  CHANNEL TEXT,
  ORDER_DATE TEXT,
  INSTALL_YN TEXT
);

CREATE TABLE GUILD_REVIEW (
  REVIEW_ID TEXT PRIMARY KEY,
  ITEM_ID TEXT,
  RATING INTEGER,
  REVIEW_TEXT TEXT,
  CREATED_AT TEXT
);

CREATE TABLE ACADEMY_SCORE (
  STUDENT_ID TEXT,
  STUDENT_NAME TEXT NOT NULL,
  CLASS_NAME TEXT,
  SUBJECT TEXT,
  SCORE INTEGER
);

INSERT INTO GUILD_DEPT VALUES
  ('D001', '탐험대', '북부'),
  ('D002', '도서관', '중앙'),
  ('D003', '연금공방', '동부'),
  ('D004', '데이터실', '중앙');

INSERT INTO GUILD_MEMBER VALUES
  ('M001', '아리아', 'D002', '선임', 'F', '19960315', '20210301', 'N', NULL, 4200),
  ('M002', '카일', 'D001', '매니저', 'M', '19920820', '20190510', 'Y', '20250215', 5100),
  ('M003', '노아', 'D004', '책임', 'M', '19941104', '20200901', 'N', NULL, 4800),
  ('M004', '미라', 'D003', '매니저', 'F', '19980122', '20220401', 'Y', '20250601', 3900),
  ('M005', '리아', 'D002', '수습', 'F', '20010711', '20250115', 'N', NULL, 3100),
  ('M006', '레오', 'D001', '전임', 'M', '19950530', '20200201', 'N', NULL, 4000),
  ('M007', '세라', 'D003', '선임', 'F', '19970918', '20230301', 'N', NULL, 4300),
  ('M008', '하준', 'D004', '전임', 'M', '19991205', '20240701', 'Y', '20250820', 3600);

INSERT INTO GUILD_ITEM VALUES
  ('I001', '체력 물약', 'POTION', 120, 350),
  ('I002', '마나 물약', 'POTION', 150, 180),
  ('I003', '룬 나침반', 'TOOL', 480, 90),
  ('I004', '고대 마법서', 'BOOK', 850, 45),
  ('I005', '별빛 지팡이', 'WEAPON', 1200, 25),
  ('I006', '수습 단검', 'WEAPON', 300, 220);

INSERT INTO GUILD_ORDER VALUES
  ('O001', 'M001', 'I004', 850, 'GUILD_APP', '20260110', 'Y'),
  ('O002', 'M001', 'I001', 120, 'SHOP', '20260115', 'N'),
  ('O003', 'M003', 'I003', 480, 'GUILD_APP', '20260202', 'Y'),
  ('O004', 'M005', 'I001', 120, 'SHOP', '20260214', 'N'),
  ('O005', 'M006', 'I005', 1200, 'GUILD_APP', '20260301', 'Y'),
  ('O006', 'M007', 'I002', 150, 'CALL_DESK', '20260308', 'N'),
  ('O007', 'M003', 'I004', 850, 'SHOP', '20260319', 'Y');

INSERT INTO GUILD_REVIEW VALUES
  ('R001', 'I001', 5, '회복 속도가 빠르고 맛이 깔끔합니다', '20260120'),
  ('R002', 'I001', 4, '가격이 합리적이고 소음이 없습니다', '20260125'),
  ('R003', 'I002', 2, '병이 조금 새는 불량 느낌이 있어요', '20260203'),
  ('R004', 'I003', 5, '던전 방향을 정확하게 가리킵니다', '20260210'),
  ('R005', 'I004', 5, '초보자도 읽기 쉬운 마법서입니다', '20260218'),
  ('R006', 'I004', 3, '분량이 많아 조금 무겁습니다', '20260302'),
  ('R007', 'I005', 1, '소음이 크고 환불을 고민했습니다', '20260312');

INSERT INTO ACADEMY_SCORE VALUES
  ('S001', '김현철', 'A', '파이썬', 90),
  ('S001', '김현철', 'A', 'SQL', 85),
  ('S002', '문현중', 'A', '파이썬', 100),
  ('S002', '문현중', 'A', 'SQL', 70),
  ('S003', '박나선', 'B', '파이썬', 80),
  ('S003', '박나선', 'B', 'SQL', 60),
  ('S004', '물고기', 'C', '파이썬', NULL),
  ('S004', '물고기', 'C', 'SQL', 80);
`;

async function ensureSqlJs() {
  if (SQL) return SQL;
  if (!loadingPromise) {
    self.postMessage({ type: 'status', status: 'loading' });
    loadingPromise = (async () => {
      importScripts('https://cdn.jsdelivr.net/npm/sql.js@1.12.0/dist/sql-wasm.js');
      SQL = await initSqlJs({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/sql.js@1.12.0/dist/${file}`,
      });
      self.postMessage({ type: 'status', status: 'ready' });
      return SQL;
    })();
  }
  return loadingPromise;
}

/**
 * 수업의 Oracle 관용 문법(NVL, VARCHAR2, NUMBER)을 SQLite에서 매끄럽게 실행되도록 보정
 */
function preprocessOracleCompat(sql) {
  let out = sql;
  // NVL(a, b) -> COALESCE(a, b)
  out = out.replace(/\bNVL\s*\(/gi, 'COALESCE(');
  // Oracle TRUNCATE TABLE tbl -> DELETE FROM tbl
  out = out.replace(/\bTRUNCATE\s+TABLE\s+/gi, 'DELETE FROM ');
  // COMMIT / ROLLBACK 단독 문장 허용 (DDL/DML 실습 호환)
  out = out.replace(/^\s*COMMIT\s*;?\s*$/gim, '');
  return out;
}

function friendlySqlHint(msg) {
  const m = String(msg || '');
  if (m.includes('no such table')) {
    return '테이블 이름을 찾을 수 없습니다. 제공 데이터에 적힌 테이블명 철자를 확인해 보세요.';
  }
  if (m.includes('no such column')) {
    return '컬럼 이름을 찾을 수 없습니다. 컬럼명 오타나 작은따옴표(\'\') 누락(문자열 값)을 확인해 보세요.';
  }
  if (m.includes('ambiguous column name')) {
    return '두 테이블에 같은 이름의 컬럼이 있습니다. A.DEPT_ID처럼 테이블 별칭을 붙여 주세요.';
  }
  if (m.includes('syntax error')) {
    return 'SQL 문법 오류입니다. 쉼표(,), 괄호, 빈칸(___), 키워드 순서(SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY)를 확인해 보세요.';
  }
  if (m.includes('NOT NULL constraint failed')) {
    return 'NOT NULL 제약조건 위반입니다. 필수 컬럼에 NULL이 들어가지 않도록 값을 넣어 주세요.';
  }
  if (m.includes('UNIQUE constraint failed') || m.includes('PRIMARY KEY')) {
    return '기본키(PK) 또는 UNIQUE 중복 오류입니다. 이미 존재하는 키 값이 아닌지 확인해 주세요.';
  }
  if (m.includes('CHECK constraint failed')) {
    return 'CHECK 제약조건 조건을 만족하지 않는 값이 입력되었습니다.';
  }
  return 'SQL 실행 중 오류가 발생했습니다. 철자와 쉼표, 괄호를 천천히 확인해 보세요.';
}

function normalizeVal(v, tol = 0.01) {
  if (v === null || v === undefined) return 'NULL';
  if (typeof v === 'number' && !Number.isNaN(v)) {
    return Math.round(v / tol) * tol;
  }
  return String(v).trim();
}

function rowsEqual(actualRows, expectedRows, orderMatters = false, tol = 0.01) {
  if (actualRows.length !== expectedRows.length) return false;
  const encodeRow = (row) => JSON.stringify(row.map((v) => normalizeVal(v, tol)));
  const aList = actualRows.map(encodeRow);
  const eList = expectedRows.map(encodeRow);
  if (!orderMatters) {
    aList.sort();
    eList.sort();
  }
  for (let i = 0; i < aList.length; i++) {
    if (aList[i] !== eList[i]) return false;
  }
  return true;
}

function runOnFreshDb(SqlMod, sqlText) {
  const db = new SqlMod.Database();
  try {
    db.run(BASE_SCHEMA_SQL);
    const cleaned = preprocessOracleCompat(sqlText);
    const results = db.exec(cleaned);
    return { db, results };
  } catch (err) {
    db.close();
    throw err;
  }
}

self.onmessage = async (event) => {
  const { id, type, code, grading } = event.data;

  if (type === 'preload') {
    try {
      await ensureSqlJs();
      self.postMessage({ id, type: 'preloaded', ok: true });
    } catch (err) {
      self.postMessage({ id, type: 'preloaded', ok: false, error: String(err) });
    }
    return;
  }

  if (type === 'custom_execute') {
    const startedAt = performance.now();
    try {
      const SqlMod = await ensureSqlJs();
      const db = new SqlMod.Database();
      if (event.data.setupSql) {
        db.run(event.data.setupSql);
      }
      const processed = preprocessOracleCompat(code || '');
      let columns = [];
      let rows = [];
      try {
        const resSets = db.exec(processed);
        const last = resSets[resSets.length - 1];
        if (last) {
          columns = last.columns || [];
          rows = last.values || [];
        }
        db.close();
        self.postMessage({
          id,
          type: 'custom_result',
          result: {
            ok: true,
            columns,
            rows,
            error: null,
            friendlyHint: null,
            durationMs: Math.round(performance.now() - startedAt),
          },
        });
      } catch (sqlErr) {
        db.close();
        const msg = String(sqlErr?.message || sqlErr);
        self.postMessage({
          id,
          type: 'custom_result',
          result: {
            ok: false,
            columns: [],
            rows: [],
            error: msg,
            friendlyHint: friendlySqlHint(msg),
            durationMs: Math.round(performance.now() - startedAt),
          },
        });
      }
    } catch (err) {
      self.postMessage({
        id,
        type: 'custom_result',
        result: {
          ok: false,
          columns: [],
          rows: [],
          error: String(err),
          friendlyHint: 'SQL 실행 엔진을 불러오는 중 오류가 발생했습니다.',
          durationMs: Math.round(performance.now() - startedAt),
        },
      });
    }
    return;
  }

  if (type === 'execute') {
    const startedAt = performance.now();
    try {
      const SqlMod = await ensureSqlJs();
      let db = null;
      let results = [];
      try {
        const execOut = runOnFreshDb(SqlMod, code);
        db = execOut.db;
        results = execOut.results;
      } catch (sqlErr) {
        const msg = sqlErr?.message || String(sqlErr);
        self.postMessage({
          id,
          type: 'result',
          result: {
            ok: false,
            stdout: '',
            stderr: msg,
            errorType: 'SQLError',
            errorMessage: msg,
            friendlyHint: friendlySqlHint(msg),
            durationMs: Math.round(performance.now() - startedAt),
            testResults: [],
            allTestsPassed: false,
          },
        });
        return;
      }

      const lastSet = results.length > 0 ? results[results.length - 1] : null;
      let sqlColumns = lastSet ? lastSet.columns : [];
      let sqlRows = lastSet ? lastSet.values : [];

      const tests = [];
      if (grading) {
        for (const fp of grading.forbiddenPatterns || []) {
          if (code.toUpperCase().includes(fp.pattern.toUpperCase())) {
            tests.push({
              passed: false,
              description: fp.message,
              actual: '규칙 위반 감지',
              expected: '요구 조건 준수',
            });
          }
        }
        for (const rk of grading.requiredKeywords || []) {
          const okKw = code.toUpperCase().includes(rk.keyword.toUpperCase());
          tests.push({
            passed: okKw,
            description: `필수 문법 사용: ${rk.label}`,
            actual: okKw ? '사용함' : '미사용',
            expected: rk.label,
          });
        }

        const tol = grading.floatTolerance ?? 0.01;
        const orderMatters = Boolean(grading.orderMatters);

        if (grading.mode === 'sql_result' && grading.expectedSql) {
          const expExec = runOnFreshDb(SqlMod, grading.expectedSql);
          const expLast = expExec.results[expExec.results.length - 1];
          expExec.db.close();

          const expCols = expLast ? expLast.columns : [];
          const expRows = expLast ? expLast.values : [];

          const colCountOk = sqlColumns.length === expCols.length;
          tests.push({
            passed: colCountOk,
            description: `조회 컬럼 수 확인 (${expCols.length}개)`,
            actual: `${sqlColumns.length}개 (${sqlColumns.join(', ') || '없음'})`,
            expected: `${expCols.length}개 (${expCols.join(', ')})`,
          });

          const rowCountOk = sqlRows.length === expRows.length;
          tests.push({
            passed: rowCountOk,
            description: `조회 행 수 확인 (${expRows.length}행)`,
            actual: `${sqlRows.length}행`,
            expected: `${expRows.length}행`,
          });

          const dataOk = colCountOk && rowsEqual(sqlRows, expRows, orderMatters, tol);
          tests.push({
            passed: dataOk,
            description: orderMatters
              ? '결과 값 및 정렬 순서 일치 여부'
              : '결과 값 및 중복 행 일치 여부',
            actual: dataOk ? '완벽히 일치' : '결과 데이터 또는 순서 불일치',
            expected: `${expRows.length}행 기대 결과와 일치`,
          });
        } else if (grading.mode === 'sql_dml' && grading.verifySql && grading.expectedSql) {
          // 사용자 실행 후 상태 조회
          let actualState = [];
          let actualCols = [];
          try {
            const vRes = db.exec(preprocessOracleCompat(grading.verifySql));
            const vLast = vRes[vRes.length - 1];
            actualCols = vLast ? vLast.columns : [];
            actualState = vLast ? vLast.values : [];
            if (!lastSet && vLast) {
              sqlColumns = actualCols;
              sqlRows = actualState;
            }
          } catch (vErr) {
            tests.push({
              passed: false,
              description: '변경된 테이블/데이터 상태 확인',
              actual: String(vErr?.message || vErr),
              expected: '테이블 및 데이터가 올바르게 변경됨',
            });
          }

          // 정답 SQL 실행 후 기대 상태 조회
          const expExec = runOnFreshDb(SqlMod, `${grading.expectedSql};\n${grading.verifySql}`);
          const expLast = expExec.results[expExec.results.length - 1];
          expExec.db.close();
          const expState = expLast ? expLast.values : [];

          if (tests.length === 0 || tests.every((t) => t.passed)) {
            const stateOk = rowsEqual(actualState, expState, Boolean(grading.orderMatters), tol);
            tests.push({
              passed: stateOk,
              description: '실행 후 테이블·데이터 최종 상태 일치',
              actual: `${actualState.length}행 상태`,
              expected: `${expState.length}행 기대 상태`,
            });
          }
        }
      }

      if (db) db.close();

      self.postMessage({
        id,
        type: 'result',
        result: {
          ok: true,
          stdout: sqlRows.length > 0 ? `${sqlRows.length}개 행이 조회되었습니다.` : 'SQL이 정상 실행되었습니다.',
          stderr: '',
          durationMs: Math.round(performance.now() - startedAt),
          testResults: tests,
          allTestsPassed: tests.length > 0 && tests.every((t) => t.passed),
          sqlColumns,
          sqlRows: sqlRows.slice(0, 60),
          sqlRowCount: sqlRows.length,
        },
      });
    } catch (err) {
      self.postMessage({
        id,
        type: 'result',
        result: {
          ok: false,
          stdout: '',
          stderr: String(err),
          errorType: 'SQLRuntimeError',
          errorMessage: String(err),
          friendlyHint: 'SQL 실행 엔진을 불러오는 중 오류가 발생했습니다. 네트워크 연결을 확인 후 다시 시도해 주세요.',
          durationMs: Math.round(performance.now() - startedAt),
          testResults: [],
          allTestsPassed: false,
        },
      });
    }
  }
};
