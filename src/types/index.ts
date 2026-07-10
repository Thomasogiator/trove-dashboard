export interface User {
  name: string;
  accountId: string;
  lastUpdated: string;
}

export interface Summary {
  totalPortfolioValue: number;
  totalInvested: number;
  currency: string;
}

export type TransactionStatus = 'COMPLETED' | 'PENDING' | 'FAILED';
export type TransactionType = 'BUY' | 'SELL';

export interface Holding {
  id: string;
  ticker: string;
  name: string;
  sector: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
  currency: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  ticker: string;
  name: string;
  shares: number;
  pricePerShare: number;
  totalAmount: number;
  date: string;
  status: TransactionStatus;
}

export interface PortfolioData {
  user: User;
  summary: Summary;
  holdings: Holding[];
  transactions: Transaction[];
}

export interface HoldingWithMetrics extends Holding {
  currentValue: number;
  gainLossAmount: number;
  gainLossPercent: number;
  priceUnavailable: boolean;
}

export interface SectorAllocation {
  sector: string;
  value: number;
  percentage: number;
  color: string;
}

export interface AccountGroup {
  sector: string;
  positions: number;
  totalValue: number;
  color: string;
}

export interface ServiceResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}
