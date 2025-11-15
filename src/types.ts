export type ReceiptStatus = 'pending' | 'processed' | 'flagged';

export interface Transaction {
  id: string;
  merchant: string;
  category: string;
  amount: number;
  date: string;
  status: ReceiptStatus;
}

export interface BudgetCategory {
  id: string;
  label: string;
  spent: number;
  limit: number;
  accent: string;
}
