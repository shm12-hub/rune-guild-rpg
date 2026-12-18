import { ExecutionResult, QuestGradingSpec } from '../types/rpg';
import { RunnerStatus } from './pythonRunner';

type StatusListener = (status: RunnerStatus) => void;

export interface CustomSqlResult {
  ok: boolean;
  columns: string[];
  rows: (string | number | null)[][];
  error: string | null;
  friendlyHint: string | null;
  durationMs: number;
}

class SqlWorkerRunner {
  private worker: Worker | null = null;
  private status: RunnerStatus = 'idle';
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
    const worker = new Worker('/sqlWorker.js');
    worker.addEventListener('message', (event) => {
      if (event.data?.type === 'status') {
        if (event.data.status === 'loading') this.setStatus('loading');
        if (event.data.status === 'ready') this.setStatus('ready');
      }
    });
    this.worker = worker;
    return worker;
  }

  public preload() {
    const worker = this.ensureWorker();
    if (this.status === 'idle') {
      this.setStatus('loading');
      worker.postMessage({ id: ++this.reqSeq, type: 'preload' });
    }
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
      const resolveStopped = this.activeResolve;
      this.activeResolve = null;
      resolveStopped({
        ok: false,
        stdout: '',
        stderr: '사용자가 SQL 실행을 중지했습니다.',
        errorType: 'StoppedByUser',
        friendlyHint: 'SQL 실행을 중지하고 데이터베이스를 초기 상태로 되돌렸습니다.',
        durationMs: 0,
        stopped: true,
        testResults: [],
        allTestsPassed: false,
      });
    }
    this.setStatus('idle');
    this.preload();
  }

  public execute(
    code: string,
    grading?: QuestGradingSpec,
    timeoutMs = 5000
  ): Promise<ExecutionResult> {
    const worker = this.ensureWorker();
    const requestId = ++this.reqSeq;
    const wasReady = this.status === 'ready';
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

      const effectiveTimeout = wasReady ? timeoutMs : 15000;
      this.activeTimer = window.setTimeout(() => {
        worker.removeEventListener('message', onMessage);
        if (this.worker) {
          this.worker.terminate();
          this.worker = null;
        }
        this.activeResolve = null;
        this.setStatus('idle');
        this.preload();
        resolve({
          ok: false,
          stdout: '',
          stderr: `제한 시간(${Math.round(effectiveTimeout / 1000)}초)을 초과해 SQL 실행을 중지했습니다.`,
          errorType: 'TimeoutError',
          friendlyHint: '조인 조건 누락(카테시안 곱)이나 무한 재귀 쿼리가 있는지 확인해 보세요.',
          durationMs: effectiveTimeout,
          timedOut: true,
          testResults: [],
          allTestsPassed: false,
        });
      }, effectiveTimeout);

      worker.postMessage({ id: requestId, type: 'execute', code, grading: grading ?? null });
    });
  }

  public executeCustom(
    code: string,
    setupSql: string,
    timeoutMs = 5000
  ): Promise<CustomSqlResult> {
    const worker = this.ensureWorker();
    const requestId = ++this.reqSeq;
    const wasReady = this.status === 'ready';
    this.setStatus('running');

    return new Promise<CustomSqlResult>((resolve) => {
      const onMessage = (event: MessageEvent) => {
        if (event.data?.id !== requestId || event.data?.type !== 'custom_result') return;
        worker.removeEventListener('message', onMessage);
        if (this.activeTimer !== null) {
          window.clearTimeout(this.activeTimer);
          this.activeTimer = null;
        }
        this.setStatus('ready');
        resolve(event.data.result as CustomSqlResult);
      };

      worker.addEventListener('message', onMessage);

      const effectiveTimeout = wasReady ? timeoutMs : 15000;
      this.activeTimer = window.setTimeout(() => {
        worker.removeEventListener('message', onMessage);
        if (this.worker) {
          this.worker.terminate();
          this.worker = null;
        }
        this.setStatus('idle');
        this.preload();
        resolve({
          ok: false,
          columns: [],
          rows: [],
          error: '제한 시간 초과',
          friendlyHint: 'SQL 실행 시간이 초과되었습니다.',
          durationMs: effectiveTimeout,
        });
      }, effectiveTimeout);

      worker.postMessage({ id: requestId, type: 'custom_execute', code, setupSql });
    });
  }
}

export const sqlRunner = new SqlWorkerRunner();
