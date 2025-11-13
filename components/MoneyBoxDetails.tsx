
import React from 'react';
import { MoneyBox, Transaction } from '../types';
import { ArrowUpIcon, ArrowDownIcon } from './Icons';

interface MoneyBoxDetailsProps {
  box: MoneyBox;
  onBack: () => void;
}

const TransactionRow: React.FC<{ tx: Transaction }> = ({ tx }) => {
  const isDeposit = tx.type === 'deposit';
  const currencyFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });
  
  return (
    <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg mb-2">
        <div className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${isDeposit ? 'bg-emerald-500/20 text-emerald-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                {isDeposit ? <ArrowUpIcon className="w-6 h-6" /> : <ArrowDownIcon className="w-6 h-6" />}
            </div>
            <div>
                <p className="text-slate-100 font-medium">{tx.description}</p>
                <p className="text-slate-400 text-sm">{new Date(tx.date).toLocaleString()}</p>
            </div>
        </div>
        <p className={`font-bold text-lg ${isDeposit ? 'text-emerald-400' : 'text-yellow-400'}`}>
            {isDeposit ? '+' : '-'}{currencyFormatter.format(tx.amount)}
        </p>
    </div>
  );
};

const MoneyBoxDetails: React.FC<MoneyBoxDetailsProps> = ({ box, onBack }) => {
  const currencyFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });

  const progress = box.target > 0 ? (box.currentAmount / box.target) * 100 : 0;
  const progressPercentage = Math.min(progress, 100);

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-6 text-white">
      <button onClick={onBack} className="mb-6 px-4 py-2 bg-slate-700 rounded-md hover:bg-slate-600 transition">
        &larr; Back to All MoneyBoxes
      </button>

      <div className="bg-brand-light p-6 rounded-xl shadow-lg mb-6">
        <h2 className="text-3xl font-bold mb-2">{box.goal}</h2>
        <p className="text-slate-400 mb-4">
          Saved {currencyFormatter.format(box.currentAmount)} of {currencyFormatter.format(box.target)}
        </p>
        <div className="w-full bg-slate-700 rounded-full h-4">
          <div
            className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-4 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
      
      <h3 className="text-2xl font-bold mb-4">Transaction History</h3>
      <div className="max-h-96 overflow-y-auto pr-2">
        {box.transactions.length === 0 ? (
          <p className="text-slate-400 text-center py-8">No transactions yet.</p>
        ) : (
          [...box.transactions].reverse().map(tx => <TransactionRow key={tx.id} tx={tx} />)
        )}
      </div>
    </div>
  );
};

export default MoneyBoxDetails;
