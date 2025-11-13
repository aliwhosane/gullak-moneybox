
export interface Transaction {
  id: string;
  type: 'deposit' | 'withdraw';
  amount: number;
  description: string;
  date: string; 
}

export interface MoneyBox {
  id: string;
  goal: string;
  target: number;
  currentAmount: number;
  transactions: Transaction[];
  createdAt: string;
}
