import { BALANCE } from '../../config/balance';

export const LEGITIMATE_PROCESSES = [
  { name: 'KaiShell', code: '0x101' },
  { name: 'KAI_Vision', code: '0x204' },
  { name: 'DataSync', code: '0x305' },
  { name: 'RouteCache', code: '0x420' },
];

export const MALICIOUS_PROCESS_NAMES = [
  'OmniTrace',
  'SecurityWatch',
  'RedDaemon',
  'CorruptLink',
];

export const MALICIOUS_CODE = BALANCE.taskManager.maliciousCode;
