/* global importScripts, loadPyodide */

let pyodide = null;
let loadingPromise = null;

async function ensurePyodide() {
  if (pyodide) return pyodide;
  if (!loadingPromise) {
    self.postMessage({ type: 'status', status: 'loading' });
    loadingPromise = (async () => {
      importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js');
      pyodide = await loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/',
      });
      self.postMessage({ type: 'status', status: 'ready' });
      return pyodide;
    })();
  }
  return loadingPromise;
}

const HARNESS_PYTHON = `
import io
import json
import math
import sys
import traceback
from contextlib import redirect_stdout, redirect_stderr

def _friendly_hint(err_type, err_msg):
    if err_type == "SyntaxError":
        return "문법 오류입니다. 따옴표('', \\"\\"), 괄호 (), 콜론(:), 또는 빈칸(___)이 그대로 남아 있는지 확인해 보세요."
    if err_type == "IndentationError":
        return "들여쓰기 오류입니다. def 또는 조건문 아래 줄은 스페이스 4칸으로 일정하게 맞춰 주세요."
    if err_type == "NameError":
        return "이름 오류입니다. 변수명이나 함수명 오타가 있거나, 문자열에 따옴표를 빼먹었는지 확인해 보세요."
    if err_type == "TypeError":
        return "자료형 오류입니다. 문자열과 숫자를 '+'로 바로 더했거나 함수 인자 개수가 다를 수 있습니다. f-string이나 str()을 활용해 보세요."
    if err_type == "IndexError":
        return "인덱스 범위 오류입니다. 문자열/리스트 길이보다 큰 위치에 접근했습니다. 인덱스는 0부터 시작합니다."
    if err_type == "ValueError":
        return "값 변환 오류입니다. int() 등에 숫자가 아닌 문자가 들어갔는지 확인해 보세요."
    if err_type == "AttributeError":
        return "메서드 이름 오류입니다. strip(), upper(), replace(), split() 등의 철자와 괄호를 확인해 보세요."
    if err_type == "ZeroDivisionError":
        return "0으로 나눌 수 없습니다. 나누는 값을 확인해 주세요."
    return "실행 중 오류가 발생했습니다. 오류 줄 번호와 오타를 천천히 확인해 보세요."

def _values_equal(actual, expected, tol=0.0):
    if isinstance(expected, (int, float)) and isinstance(actual, (int, float)) and not isinstance(actual, bool) and not isinstance(expected, bool):
        if tol and tol > 0:
            return math.isclose(float(actual), float(expected), abs_tol=float(tol))
        return actual == expected
    return actual == expected

def _run_user_code(user_code, grading_json):
    grading = json.loads(grading_json) if grading_json else None
    stdout_buf = io.StringIO()
    stderr_buf = io.StringIO()
    ns = {}
    err_type = None
    err_msg = None

    try:
        with redirect_stdout(stdout_buf), redirect_stderr(stderr_buf):
            exec(compile(user_code, "<quest.py>", "exec"), ns, ns)
    except Exception as exc:
        err_type = type(exc).__name__
        err_msg = str(exc)
        tb_lines = traceback.format_exc().splitlines()
        short_tb = "\\n".join(tb_lines[-4:])
        stderr_buf.write(short_tb)

    stdout_val = stdout_buf.getvalue()
    stderr_val = stderr_buf.getvalue()

    result = {
        "ok": err_type is None,
        "stdout": stdout_val,
        "stderr": stderr_val,
        "errorType": err_type,
        "errorMessage": err_msg,
        "friendlyHint": _friendly_hint(err_type, err_msg) if err_type else None,
        "testResults": [],
        "allTestsPassed": False,
    }

    if err_type is not None or not grading:
        return json.dumps(result, ensure_ascii=False)

    tests = []

    # 1) 금지 패턴 체크 (예: 하드코딩 방지)
    for fp in grading.get("forbiddenPatterns") or []:
        if fp["pattern"] in user_code:
            tests.append({
                "passed": False,
                "description": fp["message"],
                "actual": "규칙 위반 패턴 감지",
                "expected": "요구 조건 준수",
            })

    # 2) 필수 키워드 체크 (문제에 명시된 특정 함수/문법)
    for rk in grading.get("requiredKeywords") or []:
        passed_kw = rk["keyword"] in user_code
        tests.append({
            "passed": passed_kw,
            "description": f"필수 문법/함수 사용: {rk['label']}",
            "actual": "사용함" if passed_kw else "미사용",
            "expected": rk["label"],
        })

    mode = grading.get("mode")

    if mode in ("stdout", "stdout_and_vars"):
        expected_lines = grading.get("expectedLines") or []
        norm_ws = grading.get("normalizeWhitespace", True)
        actual_lines = [line.strip() if norm_ws else line.rstrip("\\r") for line in stdout_val.strip().splitlines()]
        if not stdout_val.strip():
            actual_lines = []

        if expected_lines:
            exp_norm = [line.strip() if norm_ws else line for line in expected_lines]
            line_descs = grading.get("lineDescriptions") or []
            if line_descs and len(line_descs) == len(exp_norm):
                for idx_line, exp_l in enumerate(exp_norm):
                    act_l = actual_lines[idx_line] if idx_line < len(actual_lines) else "(출력 줄 부족)"
                    tests.append({
                        "passed": act_l == exp_l,
                        "description": line_descs[idx_line],
                        "actual": act_l,
                        "expected": exp_l,
                    })
                if len(actual_lines) > len(exp_norm):
                    tests.append({
                        "passed": False,
                        "description": f"출력 줄 수 일치 ({len(exp_norm)}줄)",
                        "actual": f"{len(actual_lines)}줄 출력 (초과 출력 발생)",
                        "expected": f"{len(exp_norm)}줄",
                    })
            else:
                matched = actual_lines == exp_norm
                tests.append({
                    "passed": matched,
                    "description": "예상 출력 결과 일치 여부",
                    "actual": "\\n".join(actual_lines) if actual_lines else "(출력 없음)",
                    "expected": "\\n".join(exp_norm),
                })

        if mode == "stdout_and_vars":
            # 변수명은 자유롭게 허용하되, 사용자가 선언한 변수 중 숫자/불리언 값 보유 확인
            user_vals = [v for k, v in ns.items() if not k.startswith("__")]
            min_num = grading.get("minNumericValues") or 0
            if min_num > 0:
                num_count = sum(1 for v in user_vals if isinstance(v, (int, float)) and not isinstance(v, bool))
                tests.append({
                    "passed": num_count >= min_num,
                    "description": f"숫자형(int/float) 변수 {min_num}개 이상 선언 (변수명 자유)",
                    "actual": f"{num_count}개 선언",
                    "expected": f"{min_num}개 이상",
                })
            min_bool = grading.get("minBoolValues") or 0
            if min_bool > 0:
                bool_count = sum(1 for v in user_vals if isinstance(v, bool))
                tests.append({
                    "passed": bool_count >= min_bool,
                    "description": f"불리언(bool) 변수 {min_bool}개 이상 선언 (True/False)",
                    "actual": f"{bool_count}개 선언",
                    "expected": f"{min_bool}개 이상",
                })

    elif mode == "function":
        fn_name = grading.get("functionName")
        fn = ns.get(fn_name)
        if not callable(fn):
            tests.append({
                "passed": False,
                "description": f"함수 {fn_name}() 정의 확인",
                "actual": "함수를 찾을 수 없음",
                "expected": f"def {fn_name}(...):",
            })
        else:
            for tc in grading.get("testCases") or []:
                try:
                    actual_ret = fn(*tc["args"])
                    ok_tc = _values_equal(actual_ret, tc["expected"], tc.get("tolerance", 0.0))
                    tests.append({
                        "passed": ok_tc,
                        "description": tc["description"],
                        "actual": repr(actual_ret),
                        "expected": repr(tc["expected"]),
                    })
                except Exception as tc_exc:
                    tests.append({
                        "passed": False,
                        "description": tc["description"],
                        "actual": f"{type(tc_exc).__name__}: {tc_exc}",
                        "expected": repr(tc["expected"]),
                    })

    result["testResults"] = tests
    result["allTestsPassed"] = len(tests) > 0 and all(t["passed"] for t in tests)
    return json.dumps(result, ensure_ascii=False)

class _BossLoopLimitError(Exception):
    pass

class _BossInvalidArgError(Exception):
    def __init__(self, raw_val, line_no):
        super().__init__(f"invalid torch arg: {raw_val}")
        self.raw_val = raw_val
        self.line_no = line_no

def _run_boss_code(user_code, config_json):
    cfg = json.loads(config_json)
    torch_count = int(cfg.get("torchCount", 3))
    linked_set = set(int(x) for x in cfg.get("linkedTorches", []))
    max_calls = int(cfg.get("maxCalls", 50))

    stdout_buf = io.StringIO()
    events = []
    lit_set = set()
    call_count = 0

    def _caller_line():
        try:
            frame = sys._getframe(2)
            while frame is not None:
                if frame.f_code.co_filename == "<boss_spell.py>":
                    return int(frame.f_lineno)
                frame = frame.f_back
        except Exception:
            pass
        return 1

    def ignite(target=None):
        nonlocal call_count
        line_no = _caller_line()
        if target is None:
            raise TypeError("ignite() missing 1 required positional argument: 'number'")
        call_count += 1
        if call_count > max_calls:
            raise _BossLoopLimitError("too many calls")
        if isinstance(target, bool) or not isinstance(target, int):
            raise _BossInvalidArgError(repr(target), line_no)
        if target < 1 or target > torch_count:
            events.append({
                "type": "out_of_range",
                "target": target,
                "line": line_no,
                "isLinked": False,
            })
            return False
        if target in lit_set:
            events.append({
                "type": "already_lit",
                "target": target,
                "line": line_no,
                "isLinked": target in linked_set,
            })
            return False
        lit_set.add(target)
        events.append({
            "type": "ignite",
            "target": target,
            "line": line_no,
            "isLinked": target in linked_set,
        })
        return True

    ns = {"ignite": ignite}
    err_info = None
    loop_limited = False

    try:
        compiled = compile(user_code, "<boss_spell.py>", "exec")
        with redirect_stdout(stdout_buf):
            exec(compiled, ns, ns)
    except _BossLoopLimitError:
        loop_limited = True
    except _BossInvalidArgError as exc:
        err_info = {
            "type": "InvalidTorchArg",
            "message": exc.raw_val,
            "line": exc.line_no,
        }
    except SyntaxError as exc:
        err_info = {
            "type": type(exc).__name__,
            "message": exc.msg or str(exc),
            "line": int(exc.lineno or 1),
            "text": (exc.text or "").rstrip("\\n"),
        }
    except Exception as exc:
        tb = traceback.extract_tb(exc.__traceback__)
        user_line = 1
        for fr in reversed(tb):
            if fr.filename == "<boss_spell.py>":
                user_line = int(fr.lineno or 1)
                break
        err_info = {
            "type": type(exc).__name__,
            "message": str(exc),
            "line": user_line,
        }

    return json.dumps({
        "ok": err_info is None and not loop_limited,
        "events": events,
        "litTorches": sorted(lit_set),
        "stdout": stdout_buf.getvalue(),
        "error": err_info,
        "loopLimited": loop_limited,
    }, ensure_ascii=False)

def _run_commission_code(user_code, mode, payload_json):
    import inspect
    payload = json.loads(payload_json) if payload_json else {}
    stdout_buf = io.StringIO()
    err_info = None
    data = {}

    def _capture_err(exc):
        if isinstance(exc, SyntaxError):
            return {
                "type": type(exc).__name__,
                "message": exc.msg or str(exc),
                "line": int(exc.lineno or 1),
            }
        tb = traceback.extract_tb(exc.__traceback__)
        user_line = 1
        for fr in reversed(tb):
            if fr.filename == "<commission.py>":
                user_line = int(fr.lineno or 1)
                break
        return {
            "type": type(exc).__name__,
            "message": str(exc),
            "line": user_line,
        }

    try:
        compiled = compile(user_code, "<commission.py>", "exec")
        if mode == "py_registry":
            ns = {}
            with redirect_stdout(stdout_buf):
                exec(compiled, ns, ns)
            name_val = ns.get("name", None)
            level_val = ns.get("level", None)
            ready_val = ns.get("ready", None)
            data = {
                "hasName": "name" in ns,
                "name": name_val if isinstance(name_val, str) else (str(name_val) if name_val is not None else None),
                "nameIsStr": isinstance(name_val, str) and len(name_val.strip()) > 0,
                "hasLevel": "level" in ns,
                "level": level_val if (isinstance(level_val, int) and not isinstance(level_val, bool)) else None,
                "levelRaw": repr(level_val) if "level" in ns else None,
                "levelIsInt": isinstance(level_val, int) and not isinstance(level_val, bool) and level_val >= 1,
                "hasReady": "ready" in ns,
                "ready": ready_val if isinstance(ready_val, bool) else None,
                "readyRaw": repr(ready_val) if "ready" in ns else None,
                "readyIsBool": isinstance(ready_val, bool),
            }

        elif mode == "py_mine_cart":
            cargos = list(payload.get("cargos") or ["철광석", "석탄", "수정"])
            loaded = []
            def load(item):
                if len(loaded) >= 30:
                    raise RuntimeError("수레 적재가 너무 많이 반복됐어요 (최대 30회)")
                loaded.append(str(item))
            ns = {"cargos": list(cargos), "load": load}
            with redirect_stdout(stdout_buf):
                exec(compiled, ns, ns)
            data = {
                "expected": cargos,
                "loaded": loaded,
            }

        elif mode == "py_patrol":
            ns = {}
            with redirect_stdout(stdout_buf):
                exec(compiled, ns, ns)
            fn = ns.get("decide")
            if not callable(fn):
                data = {"hasFunction": False, "turns": []}
            else:
                sig = inspect.signature(fn)
                param_count = len(sig.parameters)
                intents = list(payload.get("intents") or ["charge", "open", "guard", "open"])
                has_counter_shield = bool(payload.get("hasCounterShield", False))
                can_counter = False
                turns = []
                hero_hp = 3
                enemy_hp = 2
                used_counter = False
                for idx_t, intent in enumerate(intents):
                    if hero_hp <= 0 or enemy_hp <= 0:
                        break
                    cc_before = can_counter
                    if param_count >= 2:
                        action = fn(intent, cc_before)
                    else:
                        action = fn(intent)
                    action_str = str(action).strip().lower() if action is not None else "none"
                    outcome = ""
                    can_counter = False
                    if action_str == "counter":
                        if has_counter_shield and cc_before:
                            enemy_hp = max(0, enemy_hp - 2)
                            used_counter = True
                            outcome = "방패 반격 성공! 돌갑옷을 단번에 부쉈어요 (-2 HP)"
                        else:
                            if intent == "charge":
                                hero_hp = max(0, hero_hp - 1)
                                outcome = "반격 준비가 안 된 상태에서 돌진을 맞았어요 (-1 HP)"
                            else:
                                outcome = "반격 조건이 맞지 않아 빗나갔어요"
                    elif intent == "charge":
                        if action_str == "defend":
                            if has_counter_shield:
                                can_counter = True
                                outcome = "돌진 방어 성공! 다음 턴 방패 반격 가능"
                            else:
                                outcome = "돌진 방어 성공! 피해를 막았어요"
                        else:
                            hero_hp = max(0, hero_hp - 1)
                            outcome = "돌진을 막지 못해 피해를 입었어요 (-1 HP)"
                    elif intent == "open":
                        if action_str == "attack":
                            enemy_hp = max(0, enemy_hp - 1)
                            outcome = "열린 갑옷 틈에 공격 명중! (-1 HP)"
                        else:
                            outcome = "공격 기회를 놓쳤어요"
                    else:
                        if action_str == "wait":
                            outcome = "방어 태세를 보며 침착하게 대기했어요"
                        elif action_str == "attack":
                            hero_hp = max(0, hero_hp - 1)
                            outcome = "단단한 갑옷에 공격이 튕겨 반격을 맞았어요 (-1 HP)"
                        else:
                            outcome = "방어 자세로 턴을 넘겼어요"
                    turns.append({
                        "turn": idx_t + 1,
                        "enemyIntent": intent,
                        "canCounterBefore": cc_before,
                        "playerAction": action_str,
                        "outcome": outcome,
                        "heroHp": hero_hp,
                        "enemyHp": enemy_hp,
                    })
                data = {
                    "hasFunction": True,
                    "turns": turns,
                    "heroHp": hero_hp,
                    "enemyHp": enemy_hp,
                    "won": enemy_hp <= 0 and hero_hp > 0,
                    "usedCounter": used_counter,
                }

        elif mode == "py_mining_report":
            records = [tuple(r) for r in (payload.get("records") or [["북부", 40], ["동부", 25], ["북부", 35], ["남부", 60], ["동부", 50]])]
            ns = {"records": list(records)}
            with redirect_stdout(stdout_buf):
                exec(compiled, ns, ns)
            totals = ns.get("totals")
            ranking = ns.get("ranking")
            clean_totals = {}
            if isinstance(totals, dict):
                for k, v in totals.items():
                    if isinstance(v, (int, float)) and not isinstance(v, bool):
                        clean_totals[str(k)] = v
            clean_ranking = [str(x) for x in ranking] if isinstance(ranking, (list, tuple)) else []
            data = {
                "totals": clean_totals,
                "ranking": clean_ranking,
            }
    except Exception as exc:
        err_info = _capture_err(exc)

    return json.dumps({
        "ok": err_info is None,
        "data": data,
        "stdout": stdout_buf.getvalue(),
        "error": err_info,
    }, ensure_ascii=False)
`;

let harnessReady = false;
const loadedPackages = new Set();

async function ensurePackagesForCode(py, code, grading) {
  const needed = new Set(grading?.needsPackages || []);
  if (/\bimport\s+numpy\b|\bfrom\s+numpy\b/.test(code)) needed.add('numpy');
  if (/\bimport\s+pandas\b|\bfrom\s+pandas\b/.test(code)) needed.add('pandas');
  const toLoad = Array.from(needed).filter((p) => !loadedPackages.has(p));
  if (toLoad.length > 0) {
    self.postMessage({ type: 'status', status: 'loading' });
    await py.loadPackage(toLoad);
    toLoad.forEach((p) => loadedPackages.add(p));
    self.postMessage({ type: 'status', status: 'ready' });
  }
}

self.onmessage = async (event) => {
  const { id, type, code, grading } = event.data;

  if (type === 'preload') {
    try {
      await ensurePyodide();
      if (!harnessReady) {
        await pyodide.runPythonAsync(HARNESS_PYTHON);
        harnessReady = true;
      }
      self.postMessage({ id, type: 'preloaded', ok: true });
    } catch (err) {
      self.postMessage({ id, type: 'preloaded', ok: false, error: String(err) });
    }
    return;
  }

  if (type === 'commission_execute') {
    const startedAt = performance.now();
    try {
      const py = await ensurePyodide();
      if (!harnessReady) {
        await py.runPythonAsync(HARNESS_PYTHON);
        harnessReady = true;
      }
      py.globals.set('__rg_comm_code', code);
      py.globals.set('__rg_comm_mode', event.data.mode || '');
      py.globals.set('__rg_comm_payload', JSON.stringify(event.data.payload || {}));
      const rawJson = await py.runPythonAsync(
        '_run_commission_code(__rg_comm_code, __rg_comm_mode, __rg_comm_payload)'
      );
      const parsed = JSON.parse(rawJson);
      parsed.durationMs = Math.round(performance.now() - startedAt);
      self.postMessage({ id, type: 'commission_result', result: parsed });
    } catch (err) {
      self.postMessage({
        id,
        type: 'commission_result',
        result: {
          ok: false,
          data: {},
          stdout: '',
          error: { type: 'WorkerError', message: String(err), line: 1 },
          durationMs: Math.round(performance.now() - startedAt),
        },
      });
    }
    return;
  }

  if (type === 'boss_execute') {
    const startedAt = performance.now();
    try {
      const py = await ensurePyodide();
      if (!harnessReady) {
        await py.runPythonAsync(HARNESS_PYTHON);
        harnessReady = true;
      }
      py.globals.set('__rg_boss_code', code);
      py.globals.set('__rg_boss_cfg_json', JSON.stringify(event.data.config || {}));
      const rawJson = await py.runPythonAsync('_run_boss_code(__rg_boss_code, __rg_boss_cfg_json)');
      const parsed = JSON.parse(rawJson);
      parsed.durationMs = Math.round(performance.now() - startedAt);
      self.postMessage({ id, type: 'boss_result', result: parsed });
    } catch (err) {
      self.postMessage({
        id,
        type: 'boss_result',
        result: {
          ok: false,
          events: [],
          litTorches: [],
          stdout: '',
          error: {
            type: 'WorkerError',
            message: String(err),
            line: 1,
          },
          loopLimited: false,
          durationMs: Math.round(performance.now() - startedAt),
        },
      });
    }
    return;
  }

  if (type === 'execute') {
    const startedAt = performance.now();
    try {
      const py = await ensurePyodide();
      if (!harnessReady) {
        await py.runPythonAsync(HARNESS_PYTHON);
        harnessReady = true;
      }
      await ensurePackagesForCode(py, code, grading);
      py.globals.set('__rg_user_code', code);
      py.globals.set('__rg_grading_json', grading ? JSON.stringify(grading) : '');
      const rawJson = await py.runPythonAsync('_run_user_code(__rg_user_code, __rg_grading_json)');
      const parsed = JSON.parse(rawJson);
      parsed.durationMs = Math.round(performance.now() - startedAt);
      self.postMessage({ id, type: 'result', result: parsed });
    } catch (err) {
      self.postMessage({
        id,
        type: 'result',
        result: {
          ok: false,
          stdout: '',
          stderr: String(err),
          errorType: 'RuntimeError',
          errorMessage: String(err),
          friendlyHint: '파이썬 실행 환경을 불러오는 중 문제가 발생했습니다. 네트워크 연결을 확인 후 다시 시도해 주세요.',
          durationMs: Math.round(performance.now() - startedAt),
          testResults: [],
          allTestsPassed: false,
        },
      });
    }
  }
};
