import { ExecutionResult, QuestGradingSpec } from '../types/rpg';
import { RunnerStatus } from './pythonRunner';

type StatusListener = (status: RunnerStatus) => void;

class HtmlDomRunner {
  private listeners = new Set<StatusListener>();

  public getStatus(): RunnerStatus {
    return 'ready';
  }

  public subscribeStatus(fn: StatusListener): () => void {
    this.listeners.add(fn);
    fn('ready');
    return () => {
      this.listeners.delete(fn);
    };
  }

  public preload() {
    // 브라우저 DOMParser 즉시 사용 가능
  }

  public stopExecution() {
    // 동기 실행이므로 즉시 종료
  }

  public async execute(code: string, grading?: QuestGradingSpec): Promise<ExecutionResult> {
    const startedAt = performance.now();
    if (code.includes('___')) {
      return {
        ok: false,
        stdout: '',
        stderr: '빈칸(___)이 남아 있습니다. 빈칸을 올바른 HTML/CSS 코드로 채워 주세요.',
        errorType: 'PlaceholderError',
        friendlyHint: '코드 안의 ___ 부분을 모두 완성한 뒤 다시 실행해 보세요.',
        durationMs: Math.round(performance.now() - startedAt),
        testResults: [],
        allTestsPassed: false,
        htmlPreview: code,
      };
    }

    const parser = new DOMParser();
    const doc = parser.parseFromString(code, 'text/html');
    const tests: NonNullable<ExecutionResult['testResults']> = [];

    if (grading) {
      for (const fp of grading.forbiddenPatterns || []) {
        if (code.toLowerCase().includes(fp.pattern.toLowerCase())) {
          tests.push({
            passed: false,
            description: fp.message,
            actual: '금지 패턴 감지',
            expected: '요구 조건 준수',
          });
        }
      }

      for (const rk of grading.requiredKeywords || []) {
        const okKw = code.toLowerCase().includes(rk.keyword.toLowerCase());
        tests.push({
          passed: okKw,
          description: `필수 HTML/CSS 요소 사용: ${rk.label}`,
          actual: okKw ? '사용함' : '미사용',
          expected: rk.label,
        });
      }

      for (const rule of grading.htmlChecks || []) {
        const els = Array.from(doc.querySelectorAll(rule.selector));
        const minCount = rule.minCount ?? 1;
        let passed = els.length >= minCount;
        let actual = `${els.length}개 요소 발견`;

        if (passed && rule.textIncludes) {
          const matchedText = els.some((el) =>
            (el.textContent || '').replace(/\s+/g, ' ').includes(rule.textIncludes!)
          );
          passed = matchedText;
          actual = matchedText
            ? `텍스트 "${rule.textIncludes}" 포함 확인`
            : `텍스트 "${rule.textIncludes}" 누락`;
        }

        if (passed && rule.attrName) {
          const matchedAttr = els.some((el) => {
            const val = el.getAttribute(rule.attrName!);
            if (val === null) return false;
            if (rule.attrValue === undefined) return val.length > 0;
            return val.trim().toLowerCase() === rule.attrValue.trim().toLowerCase();
          });
          passed = matchedAttr;
          actual = matchedAttr
            ? `${rule.attrName} 속성 일치`
            : `${rule.attrName}${rule.attrValue ? `="${rule.attrValue}"` : ''} 속성 누락/불일치`;
        }

        tests.push({
          passed,
          description: rule.description,
          actual,
          expected: `${rule.selector} 조건 충족`,
        });
      }
    }

    return {
      ok: true,
      stdout: 'HTML/CSS 미리보기를 렌더링했습니다.',
      stderr: '',
      durationMs: Math.round(performance.now() - startedAt),
      testResults: tests,
      allTestsPassed: tests.length > 0 && tests.every((t) => t.passed),
      htmlPreview: code,
    };
  }
}

export const htmlRunner = new HtmlDomRunner();
