export type IntegrityLevel = 'stable' | 'interference' | 'critical' | 'lost';

export function clampIntegrity(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function calculateCorruption(integrity: number): number {
  return 100 - clampIntegrity(integrity);
}

export function getIntegrityLevel(integrity: number): IntegrityLevel {
  const safeIntegrity = clampIntegrity(integrity);
  if (safeIntegrity === 0) return 'lost';
  if (safeIntegrity <= 30) return 'critical';
  if (safeIntegrity <= 70) return 'interference';
  return 'stable';
}

export function applyDamage(integrity: number, damage: number): number {
  if (!Number.isFinite(damage) || damage <= 0) return clampIntegrity(integrity);
  return clampIntegrity(integrity - damage);
}

export function applyRecovery(integrity: number, amount: number): number {
  if (!Number.isFinite(amount) || amount <= 0) return clampIntegrity(integrity);
  return clampIntegrity(integrity + amount);
}
