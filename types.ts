export type TransactionType = 'income' | 'expense';
export type Currency = 'UZS' | 'USD' | 'RUB';
export type Theme = 'light' | 'dark';

export interface Transaction {
  id: string;
  type: TransactionType;
  category: string;
  amount: number;
  date: string; // ISO String
  currency: Currency;
  note?: string;
}

export interface CategoryMap {
  income: string[];
  expense: string[];
}

export interface AppState {
  transactions: Transaction[];
  categories: CategoryMap;
  currency: Currency;
  theme: Theme;
  initialBalance: number;
}
