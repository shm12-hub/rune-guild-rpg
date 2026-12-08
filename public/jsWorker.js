/* Sandboxed JavaScript Execution & Grading Web Worker for PyRPG (PR) */

function createMiniElement(spec) {
  const listeners = {};
  let _html = spec.innerHTML !== undefined ? String(spec.innerHTML) : '';
  let _text =
    spec.innerText !== undefined
      ? String(spec.innerText)
      : _html.replace(/<[^>]*>/g, '');

  const el = {
    tagName: String(spec.tag || 'div').toUpperCase(),
    id: spec.id || '',
    className: spec.className || '',
    name: spec.name || '',
    value: spec.value !== undefined ? String(spec.value) : '',
    src: spec.src || '',
    get innerText() {
      return _text;
    },
    set innerText(v) {
      _text = String(v);
      _html = _text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    },
    get innerHTML() {
      return _html;
    },
    set innerHTML(v) {
      _html = String(v);
      _text = _html.replace(/<[^>]*>/g, '');
    },
    style: { ...(spec.style || {}) },
    onclick: null,
    addEventListener(type, fn) {
      if (typeof fn !== 'function') return;
      if (!listeners[type]) listeners[type] = [];
      listeners[type].push(fn);
    },
    dispatchEvent(type) {
      const results = [];
      const evt = { type, target: el, currentTarget: el };
      if (type === 'click' && typeof el.onclick === 'function') {
        results.push(el.onclick.call(el, evt));
      }
      for (const fn of listeners[type] || []) {
        results.push(fn.call(el, evt));
      }
      return results.some((r) => r && typeof r.then === 'function') ? Promise.all(results) : undefined;
    },
    click() {
      return el.dispatchEvent('click');
    },
  };
  return el;
}

function matchSimpleSelector(el, sel) {
  const s = sel.trim();
  if (!s) return false;
  if (s.startsWith('#')) return el.id === s.slice(1);
  if (s.startsWith('.')) return el.className.split(/\s+/).includes(s.slice(1));
  if (s.includes('#')) {
    const [tag, id] = s.split('#');
    return el.tagName === tag.toUpperCase() && el.id === id;
  }
  if (s.includes('.')) {
    const [tag, cls] = s.split('.');
    return el.tagName === tag.toUpperCase() && el.className.split(/\s+/).includes(cls);
  }
  return el.tagName === s.toUpperCase();
}

function createMiniDom(domSpec) {
  const elements = (domSpec.elements || []).map(createMiniElement);
  return {
    getElementById(id) {
      return elements.find((e) => e.id === id) || null;
    },
    getElementsByTagName(tag) {
      const t = String(tag).toUpperCase();
      return elements.filter((e) => t === '*' || e.tagName === t);
    },
    getElementsByClassName(cls) {
      return elements.filter((e) => e.className.split(/\s+/).includes(cls));
    },
    getElementsByName(name) {
      return elements.filter((e) => e.name === name);
    },
    querySelector(sel) {
      return elements.find((e) => matchSimpleSelector(e, sel)) || null;
    },
    querySelectorAll(sel) {
      return elements.filter((e) => matchSimpleSelector(e, sel));
    },
  };
}

function createMockFetch(fetchSpec) {
  const routes = fetchSpec.routes || {};
  const fallback = fetchSpec.defaultResponse || { ok: false, status: 404, body: { error: 'Not Found' } };
  return async (url) => {
    const u = String(url);
    let matched = null;
    for (const [key, res] of Object.entries(routes)) {
      if (u.includes(key)) {
        matched = res;
        break;
      }
    }
    const target = matched || fallback;
    if (target.reject) {
      throw new Error(target.error || 'Network Error');
    }
    const status = target.status !== undefined ? target.status : 200;
    const ok = target.ok !== undefined ? Boolean(target.ok) : status >= 200 && status < 300;
    return {
      ok,
      status,
      url: u,
      json: async () => JSON.parse(JSON.stringify(target.body)),
    };
  };
}

function hydrateArg(arg) {
  if (arg && typeof arg === 'object' && !Array.isArray(arg)) {
    if (arg.__miniDom) return createMiniDom(arg.__miniDom);
    if (arg.__mockFetch) return createMockFetch(arg.__mockFetch);
  }
  return arg;
}

function deepEqual(a, b, tol = 0) {
  if (typeof a === 'number' && typeof b === 'number') {
    if (Number.isNaN(a) && Number.isNaN(b)) return true;
    return tol > 0 ? Math.abs(a - b) <= tol : a === b;
  }
  if (a === b) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!(i in a) || !(i in b)) return false;
      if (!deepEqual(a[i], b[i], tol)) return false;
    }
    return true;
  }
  const ka = Object.keys(a).sort();
  const kb = Object.keys(b).sort();
  if (ka.length !== kb.length) return false;
  return ka.every((k, i) => k === kb[i] && deepEqual(a[k], b[k], tol));
}

function friendlyJsHint(errName, errMsg) {
  if (errMsg && String(errMsg).includes('___')) {
    return '코드 안에 빈칸(___)이 그대로 남아 있습니다! ___ 세 글자를 지우고 알맞은 변수·연산자·메서드로 바꿔 넣은 뒤 다시 실행해 보세요.';
  }
  if (errName === 'SyntaxError') {
    return '자바스크립트 문법 오류입니다. 중괄호 {}, 소괄호 (), 따옴표(또는 백틱 `), 빈칸(___)이 남아있는지 확인해 보세요.';
  }
  if (errName === 'ReferenceError') {
    return '선언되지 않은 변수나 함수 이름을 참조했습니다. 매개변수 이름이나 대소문자 철자를 확인해 보세요.';
  }
  if (errName === 'TypeError') {
    return '자료형 오류입니다. null/undefined의 속성을 읽거나 함수가 아닌 값을 호출했는지 확인해 보세요.';
  }
  return `실행 중 오류가 발생했습니다 (${errMsg}). 코드를 한 줄씩 점검해 보세요.`;
}

function formatPreviewArg(arg) {
  if (arg && typeof arg === 'object' && !Array.isArray(arg)) {
    if (arg.__miniDom) return 'document(가상DOM)';
    if (arg.__mockFetch) return 'fetchFn(가상API)';
  }
  return JSON.stringify(arg);
}

self.onmessage = async (event) => {
  const { id, type, code, grading, preview } = event.data;
  if (type === 'preload') {
    self.postMessage({ type: 'status', status: 'ready' });
    self.postMessage({ id, type: 'preloaded', ok: true });
    return;
  }
  if (type !== 'execute') return;

  const startedAt = performance.now();
  const logs = [];
  const fakeConsole = {
    log: (...args) => {
      logs.push(
        args
          .map((a) => (typeof a === 'object' && a !== null ? JSON.stringify(a) : String(a)))
          .join(' ')
      );
    },
  };

  let errName = null;
  let errMsg = null;
  let exportedFn = null;

  try {
    const fnName = grading?.functionName || preview?.functionName;
    const wrapped = fnName
      ? `"use strict";\n${code}\n;return (typeof ${fnName} === 'function' ? ${fnName} : null);`
      : `"use strict";\n${code}`;
    const runner = new Function('console', wrapped);
    exportedFn = runner(fakeConsole);
  } catch (err) {
    errName = err?.name || 'Error';
    errMsg = err?.message || String(err);
  }

  if (errName) {
    self.postMessage({
      id,
      type: 'result',
      result: {
        ok: false,
        stdout: logs.join('\n'),
        stderr: `${errName}: ${errMsg}`,
        errorType: errName,
        errorMessage: errMsg,
        friendlyHint: friendlyJsHint(errName, errMsg),
        durationMs: Math.round(performance.now() - startedAt),
        testResults: [],
        allTestsPassed: false,
      },
    });
    return;
  }

  const tests = [];
  if (grading) {
    for (const fp of grading.forbiddenPatterns || []) {
      if (code.includes(fp.pattern)) {
        tests.push({
          passed: false,
          description: fp.message,
          actual: '규칙 위반 패턴 감지',
          expected: '요구 조건 준수',
        });
      }
    }
    for (const rk of grading.requiredKeywords || []) {
      const okKw = code.includes(rk.keyword);
      tests.push({
        passed: okKw,
        description: `필수 문법 사용: ${rk.label}`,
        actual: okKw ? '사용함' : '미사용',
        expected: rk.label,
      });
    }

    if (grading.mode === 'stdout' || (grading.mode === 'js_code' && grading.expectedLines)) {
      const exp = (grading.expectedLines || []).map((l) => l.trim());
      const curOut = logs.join('\n').trim();
      const act = curOut ? curOut.split(/\r?\n/).map((l) => l.trim()) : [];
      const matched = act.length === exp.length && act.every((l, i) => l === exp[i]);
      tests.push({
        passed: matched,
        description: 'console.log 출력 결과 일치 여부',
        actual: act.join('\n') || '(출력 없음)',
        expected: exp.join('\n'),
      });
    }

    if (grading.mode === 'function' || (grading.mode === 'js_code' && grading.functionName)) {
      const fnName = grading.functionName;
      if (typeof exportedFn !== 'function') {
        tests.push({
          passed: false,
          description: `함수 ${fnName}() 정의 확인`,
          actual: '함수를 찾을 수 없음',
          expected: `function ${fnName}(...) 또는 const ${fnName} = (...) => ...`,
        });
      } else {
        for (const tc of grading.testCases || []) {
          try {
            const rawArgs = JSON.parse(JSON.stringify(tc.args));
            const hydratedArgs = rawArgs.map(hydrateArg);
            const actualRet = await exportedFn(...hydratedArgs);
            const okTc = deepEqual(actualRet, tc.expected, tc.tolerance || 0);
            tests.push({
              passed: okTc,
              description: tc.description,
              actual: JSON.stringify(actualRet),
              expected: JSON.stringify(tc.expected),
            });
          } catch (tcErr) {
            tests.push({
              passed: false,
              description: tc.description,
              actual: `${tcErr?.name || 'Error'}: ${tcErr?.message || tcErr}`,
              expected: JSON.stringify(tc.expected),
            });
          }
        }
      }
    }
  }

  if (!grading && preview && preview.functionName && Array.isArray(preview.args)) {
    if (typeof exportedFn !== 'function') {
      self.postMessage({
        id,
        type: 'result',
        result: {
          ok: false,
          stdout: logs.join('\n'),
          stderr: `ReferenceError: 함수 ${preview.functionName}()가 정의되어 있지 않습니다.`,
          errorType: 'ReferenceError',
          errorMessage: `함수 ${preview.functionName}()가 정의되어 있지 않습니다.`,
          friendlyHint: `함수 이름 ${preview.functionName}을 지우거나 바꾸지 않았는지 확인해 보세요.`,
          durationMs: Math.round(performance.now() - startedAt),
          testResults: [],
          allTestsPassed: false,
        },
      });
      return;
    }
    try {
      const rawArgs = JSON.parse(JSON.stringify(preview.args));
      const hydratedArgs = rawArgs.map(hydrateArg);
      const previewRet = await exportedFn(...hydratedArgs);
      const argText = preview.args.map(formatPreviewArg).join(', ');
      const retText = previewRet === undefined ? 'undefined (return 값이 없습니다)' : JSON.stringify(previewRet);
      logs.push(`[예시 실행] ${preview.functionName}(${argText}) → ${retText}`);
    } catch (prevErr) {
      const pName = prevErr?.name || 'Error';
      const pMsg = prevErr?.message || String(prevErr);
      self.postMessage({
        id,
        type: 'result',
        result: {
          ok: false,
          stdout: logs.join('\n'),
          stderr: `${pName}: ${pMsg}`,
          errorType: pName,
          errorMessage: pMsg,
          friendlyHint: friendlyJsHint(pName, pMsg),
          durationMs: Math.round(performance.now() - startedAt),
          testResults: [],
          allTestsPassed: false,
        },
      });
      return;
    }
  }

  self.postMessage({
    id,
    type: 'result',
    result: {
      ok: true,
      stdout: logs.join('\n'),
      stderr: '',
      durationMs: Math.round(performance.now() - startedAt),
      testResults: tests,
      allTestsPassed: tests.length > 0 && tests.every((t) => t.passed),
    },
  });
};
