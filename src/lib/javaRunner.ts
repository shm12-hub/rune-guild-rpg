import { ExecutionResult, QuestGradingSpec } from '../types/rpg';
import { RunnerStatus } from './pythonRunner';

type StatusListener = (status: RunnerStatus) => void;

function checkBalancedPairs(code: string): string | null {
  const stack: string[] = [];
  const pairs: Record<string, string> = { ')': '(', '}': '{', ']': '[' };
  let inStr: string | null = null;
  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    if (inStr) {
      if (ch === '\\') {
        i++;
        continue;
      }
      if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inStr = ch;
      continue;
    }
    if (ch === '(' || ch === '{' || ch === '[') {
      stack.push(ch);
    } else if (pairs[ch]) {
      if (stack.pop() !== pairs[ch]) {
        return `괄호 짝이 맞지 않습니다 ('${ch}').`;
      }
    }
  }
  if (inStr) return '닫히지 않은 문자열 따옴표가 있습니다.';
  if (stack.length > 0) return `닫히지 않은 괄호('${stack[stack.length - 1]}')가 남아 있습니다.`;
  return null;
}

class JavaStaticRunner {
  public getStatus(): RunnerStatus {
    return 'ready';
  }

  public subscribeStatus(fn: StatusListener): () => void {
    fn('ready');
    return () => {};
  }

  public preload() {}
  public stopExecution() {}

  public async execute(code: string, grading?: QuestGradingSpec): Promise<ExecutionResult> {
    const startedAt = performance.now();

    if (code.includes('___')) {
      return {
        ok: false,
        stdout: '',
        stderr: '빈칸(___)이 남아 있습니다. 올바른 Java 코드로 채워 주세요.',
        errorType: 'CompileError',
        friendlyHint: '코드 안의 ___ 빈칸을 모두 완성한 뒤 다시 실행해 보세요.',
        durationMs: Math.round(performance.now() - startedAt),
        testResults: [],
        allTestsPassed: false,
      };
    }

    const balanceErr = checkBalancedPairs(code);
    if (balanceErr) {
      return {
        ok: false,
        stdout: '',
        stderr: `SyntaxError: ${balanceErr}`,
        errorType: 'CompileError',
        friendlyHint: '중괄호 {}, 소괄호 (), 따옴표 짝과 세미콜론(;)을 확인해 보세요.',
        durationMs: Math.round(performance.now() - startedAt),
        testResults: [],
        allTestsPassed: false,
      };
    }

    // 주석(//..., /* ... */)을 제거한 활성 코드 기준으로 키워드/구현을 검증
    const stripJavaComments = (src: string): string => {
      let out = '';
      let inStr: string | null = null;
      for (let i = 0; i < src.length; i++) {
        const ch = src[i];
        const next = src[i + 1];
        if (inStr) {
          out += ch;
          if (ch === '\\' && i + 1 < src.length) {
            out += src[++i];
            continue;
          }
          if (ch === inStr) inStr = null;
          continue;
        }
        if (ch === '"' || ch === "'") {
          inStr = ch;
          out += ch;
          continue;
        }
        if (ch === '/' && next === '/') {
          while (i < src.length && src[i] !== '\n') i++;
          out += '\n';
          continue;
        }
        if (ch === '/' && next === '*') {
          i += 2;
          while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) i++;
          i++;
          out += ' ';
          continue;
        }
        out += ch;
      }
      return out;
    };

    const activeCode = stripJavaComments(code);
    const normalized = activeCode.replace(/\s+/g, ' ').trim();
    const tests: NonNullable<ExecutionResult['testResults']> = [];

    if (grading) {
      for (const fp of grading.forbiddenPatterns || []) {
        if (activeCode.includes(fp.pattern)) {
          tests.push({
            passed: false,
            description: fp.message,
            actual: '금지 패턴 감지',
            expected: '요구 조건 준수',
          });
        }
      }

      for (const rk of grading.requiredKeywords || []) {
        const okKw = activeCode.includes(rk.keyword);
        tests.push({
          passed: okKw,
          description: `필수 Java 문법 사용: ${rk.label}`,
          actual: okKw ? '사용함' : '미사용',
          expected: rk.label,
        });
      }

      for (const rule of grading.javaChecks || []) {
        let passed = false;
        if (rule.isRegex) {
          passed =
            new RegExp(rule.pattern, 'm').test(activeCode) ||
            new RegExp(rule.pattern).test(normalized);
        } else {
          passed =
            activeCode.includes(rule.pattern) ||
            normalized.includes(rule.pattern.replace(/\s+/g, ' '));
        }
        tests.push({
          passed,
          description: rule.description,
          actual: passed ? '검증 통과' : '핵심 Java 구현 누락/불일치',
          expected: rule.description,
        });
      }
    }

    const prints = Array.from(activeCode.matchAll(/System\.out\.println\s*\(([^)]*)\)/g)).map((m) =>
      m[1].trim()
    );

    return {
      ok: true,
      stdout:
        prints.length > 0
          ? `[Java 정적 검증 완료]\n감지된 출력문: ${prints.join(', ')}`
          : '[Java 문법 · 구조 정적 검증 완료]',
      stderr: '',
      durationMs: Math.round(performance.now() - startedAt),
      testResults: tests,
      allTestsPassed: tests.length > 0 && tests.every((t) => t.passed),
    };
  }
}

export const javaRunner = new JavaStaticRunner();
