export interface SecurityCheck {
  id: string;
  name: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Pass' | 'Fail' | 'Warning';
  details: string;
}

export interface CeloCheck {
  id: string;
  name: string;
  status: 'Compliant' | 'Non-Compliant' | 'Partial';
  details: string;
}

export interface AuditReport {
  contractName: string;
  trustScore: number;
  securityChecks: SecurityCheck[];
  celoChecks: CeloCheck[];
  summary: string;
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}