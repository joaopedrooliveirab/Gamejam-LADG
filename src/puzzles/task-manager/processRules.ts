import { BALANCE } from '../../config/balance';
import { LEGITIMATE_PROCESSES, MALICIOUS_CODE, MALICIOUS_PROCESS_NAMES } from './data';
import type { ProcessActionResult, ProcessModel } from './types';

export const MAX_ACTIVE_PROCESSES = 8;

export function classifyProcess(code: string): 'LEGITIMATE' | 'MALICIOUS' {
  return code === BALANCE.taskManager.maliciousCode ? 'MALICIOUS' : 'LEGITIMATE';
}

function createProcess(sequence: number, now: number, elapsedMilliseconds: number): ProcessModel {
  const malicious = sequence % 3 !== 1;
  const lifetime = elapsedMilliseconds < 30_000 ? 8_000 : 6_000;
  const position = malicious
    ? {
        x: 4 + ((sequence * 17) % 82),
        y: 8 + ((sequence * 23) % 58),
      }
    : {
        x: 4 + ((sequence * 19) % 82),
        y: 8 + ((sequence * 29) % 58),
      };

  if (malicious) {
    return {
      id: `process-${sequence}-${crypto.randomUUID()}`,
      name: MALICIOUS_PROCESS_NAMES[sequence % MALICIOUS_PROCESS_NAMES.length],
      code: MALICIOUS_CODE,
      kind: 'MALICIOUS',
      expiresAt: now + lifetime,
      position,
      state: 'ACTIVE',
    };
  }

  const legitimate = LEGITIMATE_PROCESSES[sequence % LEGITIMATE_PROCESSES.length];
  return {
    id: `process-${sequence}-${crypto.randomUUID()}`,
    name: legitimate.name,
    code: legitimate.code,
    kind: 'LEGITIMATE',
    expiresAt: now + lifetime,
    position,
    state: 'ACTIVE',
  };
}

export class ProcessManagerSession {
  private processes: ProcessModel[] = [];
  private sequence = 0;
  private neutralized = 0;
  private completed = false;
  private active = false;
  private pausedAt: number | null = null;
  private startedAt = 0;
  private nextGenerationAt = 0;

  start(now: number): void {
    this.reset();
    this.active = true;
    this.startedAt = now;
    this.nextGenerationAt = now;
  }

  reset(): void {
    this.processes = [];
    this.sequence = 0;
    this.neutralized = 0;
    this.completed = false;
    this.active = false;
    this.pausedAt = null;
    this.startedAt = 0;
    this.nextGenerationAt = 0;
  }

  pause(now: number): void {
    if (!this.active || this.completed || this.pausedAt !== null) return;
    this.pausedAt = now;
  }

  resume(now: number): void {
    if (this.pausedAt === null) return;
    const pausedDuration = Math.max(0, now - this.pausedAt);
    this.startedAt += pausedDuration;
    this.nextGenerationAt += pausedDuration;
    this.processes = this.processes.map((process) => ({
      ...process,
      expiresAt: process.expiresAt + pausedDuration,
    }));
    this.pausedAt = null;
  }

  stop(): void {
    this.active = false;
    this.pausedAt = null;
  }

  generate(now: number): ProcessModel | null {
    if (!this.active || this.completed || this.pausedAt !== null) return null;
    if (now < this.nextGenerationAt || this.activeProcessCount >= MAX_ACTIVE_PROCESSES) {
      return null;
    }

    const elapsedMilliseconds = Math.max(0, now - this.startedAt);
    const process = createProcess(this.sequence, now, elapsedMilliseconds);
    this.sequence += 1;
    this.nextGenerationAt = now + (elapsedMilliseconds < 30_000 ? 1_500 : 950);
    this.processes = [...this.processes, process];
    return process;
  }

  close(processId: string): { result: ProcessActionResult; completed: boolean } {
    const process = this.processes.find((item) => item.id === processId);
    if (!process || process.state !== 'ACTIVE' || !this.active || this.pausedAt !== null) {
      return {
        result: { unique: false, kind: null, damage: 0, neutralized: false },
        completed: this.completed,
      };
    }

    const result = closeProcess(process);
    if (!result.unique) return { result, completed: this.completed };
    this.processes = this.processes.filter((item) => item.id !== processId);

    if (result.neutralized) {
      this.neutralized += 1;
      if (this.neutralized >= BALANCE.taskManager.requiredNeutralizations) {
        this.completed = true;
        this.active = false;
      }
    }
    return { result, completed: this.completed };
  }

  expireDue(now: number): number {
    if (!this.active || this.pausedAt !== null) return 0;
    let damage = 0;
    this.processes = this.processes.filter((process) => {
      if (process.expiresAt > now) return true;
      damage += expireProcess(process).damage;
      return false;
    });
    return damage;
  }

  get activeProcessCount(): number {
    return this.processes.length;
  }

  get neutralizedCount(): number {
    return this.neutralized;
  }

  get isCompleted(): boolean {
    return this.completed;
  }

  get isPaused(): boolean {
    return this.pausedAt !== null;
  }

  get activeProcesses(): ProcessModel[] {
    return this.processes;
  }
}

export function closeProcess(
  process: ProcessModel,
): ProcessActionResult {
  if (process.state !== 'ACTIVE') {
    return { unique: false, kind: null, damage: 0, neutralized: false };
  }
  if (process.kind === 'LEGITIMATE') {
    return {
      unique: true,
      kind: 'LEGITIMATE',
      damage: BALANCE.taskManager.legitimateProcessDamage,
      neutralized: false,
    };
  }
  return {
    unique: true,
    kind: 'MALICIOUS',
    damage: 0,
    neutralized: true,
  };
}

export function expireProcess(process: ProcessModel): ProcessActionResult {
  if (process.state !== 'ACTIVE') {
    return { unique: false, kind: null, damage: 0, neutralized: false };
  }
  if (process.kind === 'MALICIOUS') {
    return {
      unique: true,
      kind: 'MALICIOUS',
      damage: BALANCE.taskManager.maliciousExpirationDamage,
      neutralized: false,
    };
  }
  return { unique: true, kind: 'LEGITIMATE', damage: 0, neutralized: false };
}

export function processGate(): { tryProcess: () => boolean } {
  let processed = false;
  return {
    tryProcess: () => {
      if (processed) return false;
      processed = true;
      return true;
    },
  };
}
