export type UserRole = 'CUSTOMER' | 'AGENT' | 'MANAGER';

export type DisputeType = 
  | 'UNAUTHORIZED'
  | 'DUPLICATE'
  | 'INCORRECT_AMOUNT'
  | 'MERCHANT_ISSUE'
  | 'SUBSCRIPTION_ISSUE'
  | 'ATM_ISSUE';

export type PriorityLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export type CaseStatus = 
  | 'SUBMITTED'
  | 'VALIDATING'
  | 'ASSIGNED'
  | 'INVESTIGATING'
  | 'WAITING_FOR_INFORMATION'
  | 'DECISION_PENDING'
  | 'RESOLUTION_PROCESSING'
  | 'RESOLVED'
  | 'CLOSED';

export type TransactionStatus = 'SETTLED' | 'PENDING' | 'DISPUTED';

export type ActorType = 'CUSTOMER' | 'SYSTEM' | 'AGENT';

export interface Customer {
  id: string;
  name: string;
  email: string;
  tier: string;
  accountAgeMonths: number;
  totalDisputesHistorical: number;
  riskScore: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface Transaction {
  id: string;
  customerId: string;
  merchant: string;
  merchantCategory: string;
  amount: number;
  currency: string;
  date: string;
  status: TransactionStatus;
  location: string;
  cardLast4: string;
  authCode: string;
}

export interface EvidenceFile {
  id: string;
  disputeId: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  fileUrl: string;
  documentType: 'RECEIPT' | 'SCREENSHOT' | 'CHAT_LOG' | 'BANK_STATEMENT' | 'OTHER';
  uploadedAt: string;
}

export interface CaseEvent {
  id: string;
  disputeId: string;
  eventName: string;
  actorType: ActorType;
  actorName: string;
  timestamp: string;
  metadata?: Record<string, any>;
  description: string;
}

export interface Dispute {
  id: string;
  transactionId: string;
  customerId: string;
  type: DisputeType;
  status: CaseStatus;
  priority: PriorityLevel;
  assignedTeam: string;
  assignedAgent?: string;
  createdAt: string;
  slaDeadline: string;
  resolvedAt?: string;
  answers: Record<string, string>;
  resolutionOutcome?: 'APPROVED' | 'REJECTED' | 'PARTIAL';
  resolutionNotes?: string;
  refundAmount?: number;
}

export interface OperationalMetrics {
  openCases: number;
  newCasesToday: number;
  nearSlaBreachCount: number;
  slaBreachedCount: number;
  slaCompliancePercentage: number;
  avgResolutionTimeHours: number;
}
