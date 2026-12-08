import { ExecutionResult, QuestGradingSpec } from '../types/rpg';
import { RunnerStatus } from './pythonRunner';

type StatusListener = (status: RunnerStatus) => void;

class JsWorkerRunner {
  private worker: Worker | null = null;
  private status: RunnerStatus = 'ready';
  private listeners = new Set<StatusListener>();
  private reqSeq = 0;
  private activeResolve: ((res: ExecutionResult) => void) | null = null;
  private activeTimer: number | null = null;

  public getStatus(): RunnerStatus {
    return this.status;
  }

  public subscribeStatus(fn: StatusListener): () => void {
    this.listeners.add(fn);
    fn(this.status);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private setStatus(next: RunnerStatus) {
    this.status = next;
    this.listeners.forEach((fn) => fn(next));
  }

  private ensureWorker(): Worker {
    if (this.worker) return this.worker;
    const worker = new Worker('/jsWorker.js');
    this.worker = worker;
    return worker;
  }

  public preload() {
    this.ensureWorker();
    this.setStatus('ready');
  }

  public stopExecution() {
    if (this.activeTimer !== null) {
      window.clearTimeout(this.activeTimer);
      this.activeTimer = null;
    }
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    if (this.activeResolve) {
      const r = this.activeResolve;
      this.activeResolve = null;
      r({
        ok: false,
        stdout: '',
        stderr: '사용자가 JavaScript 실행을 중지했습니다.',
        errorType: 'StoppedByUser',
        friendlyHint: '실행을 중지했습니다.',
        durationMs: 0,
        stopped: true,
        testResults: [],
        allTestsPassed: false,
      });
    }
    this.setStatus('ready');
  }

  public execute(
    code: string,
    grading?: QuestGradingSpec,
    timeoutMs = 4000,
    preview?: { functionName: string; args: unknown[] }
  ): Promise<ExecutionResult> {
    const worker = this.ensureWorker();
    const requestId = ++this.reqSeq;
    this.setStatus('running');

    return new Promise<ExecutionResult>((resolve) => {
      this.activeResolve = resolve;

      const onMessage = (event: MessageEvent) => {
        if (event.data?.id !== requestId || event.data?.type !== 'result') return;
        worker.removeEventListener('message', onMessage);
        if (this.activeTimer !== null) {
          window.clearTimeout(this.activeTimer);
          this.activeTimer = null;
        }
        this.activeResolve = null;
        this.setStatus('ready');
        resolve(event.data.result as ExecutionResult);
      };

      worker.addEventListener('message', onMessage);
      this.activeTimer = window.setTimeout(() => {
        worker.removeEventListener('message', onMessage);
        if (this.worker) {
          this.worker.terminate();
          this.worker = null;
        }
        this.activeResolve = null;
        this.setStatus('ready');
        resolve({
          ok: false,
          stdout: '',
          stderr: `제한 시간(${Math.round(timeoutMs / 1000)}초)을 초과해 JavaScript 실행을 중지했습니다.`,
          errorType: 'TimeoutError',
          friendlyHint: '무한 루프(while/for 종료 조건)가 있는지 확인해 보세요.',
          durationMs: timeoutMs,
          timedOut: true,
          testResults: [],
          allTestsPassed: false,
        });
      }, timeoutMs);

      worker.postMessage({
        id: requestId,
        type: 'execute',
        code,
        grading: grading ?? null,
        preview: preview ?? null,
      });
    });
  }
}

export const jsRunner = new JsWorkerRunner();
