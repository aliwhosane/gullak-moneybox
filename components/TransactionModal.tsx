
import React, { useState } from 'react';
import Modal from './Modal';
import { Transaction } from '../types';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  type: 'deposit' | 'withdraw';
  currentAmount: number;
}

const TransactionModal: React.FC<TransactionModalProps> = ({ isOpen, onClose, onSave, type, currentAmount }) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    const transactionAmount = parseFloat(amount);
    if (isNaN(transactionAmount) || transactionAmount <= 0) {
      setError('Please enter a valid amount greater than zero.');
      return;
    }
    if (type === 'withdraw' && transactionAmount > currentAmount) {
      setError('Withdrawal amount cannot be greater than the current balance.');
      return;
    }
    if (!description.trim()) {
        setError('Description is required.');
        return;
    }

    onSave({ type, amount: transactionAmount, description });
    handleClose();
  };

  const handleClose = () => {
    setAmount('');
    setDescription('');
    setError('');
    onClose();
  };

  const title = type === 'deposit' ? 'Make a Deposit' : 'Make a Withdrawal';
  const buttonColor = type === 'deposit' ? 'bg-brand-accent hover:bg-brand-accent-dark' : 'bg-yellow-500 hover:bg-yellow-600';

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={title}>
      <div className="space-y-4">
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-slate-300 mb-1">Amount ($)</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full bg-brand-dark border border-slate-600 rounded-md p-2 text-white focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition"
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-1">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={`e.g., Birthday gift, Paid for ${type === 'deposit' ? '...' : '...'}`}
            rows={3}
            className="w-full bg-brand-dark border border-slate-600 rounded-md p-2 text-white focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition"
          />
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <div className="flex justify-end space-x-3 pt-2">
            <button
                onClick={handleClose}
                className="px-4 py-2 bg-slate-600 text-white rounded-md hover:bg-slate-700 transition"
            >
                Cancel
            </button>
            <button
                onClick={handleSave}
                className={`px-4 py-2 text-white rounded-md transition ${buttonColor}`}
            >
                {type === 'deposit' ? 'Deposit' : 'Withdraw'}
            </button>
        </div>
      </div>
    </Modal>
  );
};

export default TransactionModal;
