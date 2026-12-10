export const BALANCE = {
  initialIntegrity: 100,
  protocolRecovery: 15,
  defragmentation: {
    roundDurations: [45, 35, 25] as const,
    incorrectAnswerDamage: 10,
    timeoutDamage: 15,
  },
  taskManager: {
    duration: 60,
    requiredNeutralizations: 12,
    maliciousCode: '0x666',
    legitimateProcessDamage: 10,
    maliciousExpirationDamage: 5,
  },
  networkBreach: {
    mapCount: 2,
    duration: 60,
    timeoutDamage: 15,
    minNodes: 7,
    maxNodes: 12,
    blockedConnectionDamage: 15,
  },
} as const;
