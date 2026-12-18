import { ExecutionResult, QuestGradingSpec } from '../types/rpg';

export type RunnerStatus = 'idle' | 'loading' | 'ready' | 'running' | 'error';

export interface BossActionEvent {
  type: 'ignite' | 'already_lit' | 'out_of_range';
  target: number;
  line: number;
  isLinked: boolean;
}

export interface BossExecutionError {
  type: string;
  message: string;
  line: number;
  text?: string;
}

export interface BossExecutionResult {
  ok: boolean;
  events: BossActionEvent[];
  litTorches: number[];
  stdout: string;
  error: BossExecutionError | null;
  loopLimited: boolean;
  timedOut?: boolean;
  stopped?: boolean;
  durationMs: number;
}

export interface BossExecutionConfig {
  torchCount: number;
  linkedTorches: number[];
  maxCalls?: number;
}

export interface CommissionWorkerResult {
  ok: boolean;
  data: Record<string, unknown>;
  stdout: string;
  error: BossExecutionError | null;
  timedOut?: boolean;
  durationMs: number;
}

type StatusListener = (status: RunnerStatus) => void;

class PythonWorkerRunner {
  private worker: Worker | null = null;
  private status: RunnerStatus = 'idle';
  private listeners = new Set<StatusListener>();
  private reqSeq = 0;
  private activeReject: ((res: ExecutionResult) => void) | null = null;
  private activeBossReject: ((res: BossExecutionResult) => void) | null = null;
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
    const worker = new Worker('/pyodideWorker.js');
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
    if (this.activeReject) {
      const resolveStopped = this.activeReject;
      this.activeReject = null;
      resolveStopped({
        ok: false,
        stdout: '',
        stderr: '사용자가 코드 실행을 중지했습니다.',
        errorType: 'StoppedByUser',
        friendlyHint: '실행을 중지하고 파이썬 환경을 깨끗하게 초기화했습니다.',
        durationMs: 0,
        stopped: true,
        testResults: [],
        allTestsPassed: false,
      });
    }
    if (this.activeBossReject) {
      const resolveBossStopped = this.activeBossReject;
      this.activeBossReject = null;
      resolveBossStopped({
        ok: false,
        events: [],
        litTorches: [],
        stdout: '',
        error: null,
        loopLimited: false,
        stopped: true,
        durationMs: 0,
      });
    }
    this.setStatus('idle');
    // 다음 실행이 빠르도록 새 워커를 조용히 다시 준비
    this.preload();
  }

  public executeBoss(
    code: string,
    config: BossExecutionConfig,
    timeoutMs = 5000
  ): Promise<BossExecutionResult> {
    const worker = this.ensureWorker();
    const requestId = ++this.reqSeq;
    const wasReady = this.status === 'ready';
    this.setStatus('running');

    return new Promise<BossExecutionResult>((resolve) => {
      this.activeBossReject = resolve;

      const onMessage = (event: MessageEvent) => {
        if (event.data?.id !== requestId || event.data?.type !== 'boss_result') return;
        worker.removeEventListener('message', onMessage);
        if (this.activeTimer !== null) {
          window.clearTimeout(this.activeTimer);
          this.activeTimer = null;
        }
        this.activeBossReject = null;
        this.setStatus('ready');
        resolve(event.data.result as BossExecutionResult);
      };

      worker.addEventListener('message', onMessage);

      const effectiveTimeout = !wasReady ? Math.max(timeoutMs, 30000) : timeoutMs;
      this.activeTimer = window.setTimeout(() => {
        worker.removeEventListener('message', onMessage);
        if (this.worker) {
          this.worker.terminate();
          this.worker = null;
        }
        this.activeBossReject = null;
        this.setStatus('idle');
        this.preload();
        resolve({
          ok: false,
          events: [],
          litTorches: [],
          stdout: '',
          error: null,
          loopLimited: false,
          timedOut: true,
          durationMs: effectiveTimeout,
        });
      }, effectiveTimeout);

      worker.postMessage({ id: requestId, type: 'boss_execute', code, config });
    });
  }

  public executeCommission(
    code: string,
    mode: string,
    payload: Record<string, unknown> = {},
    timeoutMs = 5000
  ): Promise<CommissionWorkerResult> {
    const worker = this.ensureWorker();
    const requestId = ++this.reqSeq;
    const wasReady = this.status === 'ready';
    this.setStatus('running');

    return new Promise<CommissionWorkerResult>((resolve) => {
      const onMessage = (event: MessageEvent) => {
        if (event.data?.id !== requestId || event.data?.type !== 'commission_result') return;
        worker.removeEventListener('message', onMessage);
        if (this.activeTimer !== null) {
          window.clearTimeout(this.activeTimer);
          this.activeTimer = null;
        }
        this.setStatus('ready');
        resolve(event.data.result as CommissionWorkerResult);
      };

      worker.addEventListener('message', onMessage);

      const effectiveTimeout = !wasReady ? Math.max(timeoutMs, 30000) : timeoutMs;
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
          data: {},
          stdout: '',
          error: { type: 'TimeoutError', message: '실행 시간이 초과됐어요.', line: 1 },
          timedOut: true,
          durationMs: effectiveTimeout,
        });
      }, effectiveTimeout);

      worker.postMessage({ id: requestId, type: 'commission_execute', code, mode, payload });
    });
  }

  public execute(
    code: string,
    grading?: QuestGradingSpec,
    timeoutMs = 6000
  ): Promise<ExecutionResult> {
    const worker = this.ensureWorker();
    const requestId = ++this.reqSeq;
    const wasReady = this.status === 'ready';
    this.setStatus('running');

    return new Promise<ExecutionResult>((resolve) => {
      this.activeReject = resolve;

      const onMessage = (event: MessageEvent) => {
        if (event.data?.id !== requestId || event.data?.type !== 'result') return;
        worker.removeEventListener('message', onMessage);
        if (this.activeTimer !== null) {
          window.clearTimeout(this.activeTimer);
          this.activeTimer = null;
        }
        this.activeReject = null;
        this.setStatus('ready');
        resolve(event.data.result as ExecutionResult);
      };

      worker.addEventListener('message', onMessage);

      // 첫 로딩이거나 NumPy/pandas 패키지 로딩이 필요한 경우 다운로드 시간을 고려해 30초 적용
      const needsExtraPackages = Boolean(grading?.needsPackages && grading.needsPackages.length > 0);
      const effectiveTimeout = !wasReady || needsExtraPackages ? Math.max(timeoutMs, 30000) : timeoutMs;
      this.activeTimer = window.setTimeout(() => {
        worker.removeEventListener('message', onMessage);
        if (this.worker) {
          this.worker.terminate();
          this.worker = null;
        }
        this.activeReject = null;
        this.setStatus('idle');
        this.preload();
        resolve({
          ok: false,
          stdout: '',
          stderr: `제한 시간(${Math.round(effectiveTimeout / 1000)}초)을 초과하여 실행을 자동으로 중지했습니다.`,
          errorType: 'TimeoutError',
          friendlyHint: '반복문이 끝나지 않는 무한 루프가 있는지 확인하거나, 잠시 후 다시 실행해 보세요.',
          durationMs: effectiveTimeout,
          timedOut: true,
          testResults: [],
          allTestsPassed: false,
        });
      }, effectiveTimeout);

      worker.postMessage({ id: requestId, type: 'execute', code, grading: grading ?? null });
    });
  }
}

export const pythonRunner = new PythonWorkerRunner();
