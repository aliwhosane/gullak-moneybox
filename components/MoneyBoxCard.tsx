
import React from 'react';
import { MoneyBox } from '../types';
import { ArrowUpIcon, ArrowDownIcon, TrashIcon } from './Icons';

interface MoneyBoxCardProps {
  box: MoneyBox;
  onDeposit: (boxId: string) => void;
  onWithdraw: (boxId: string) => void;
  onDelete: (boxId: string) => void;
  onViewHistory: (boxId: string) => void;
}

const MoneyBoxCard: React.FC<MoneyBoxCardProps> = ({ box, onDeposit, onWithdraw, onDelete, onViewHistory }) => {
  const progress = box.target > 0 ? (box.currentAmount / box.target) * 100 : 0;
  const progressPercentage = Math.min(progress, 100).toFixed(1);

  const currencyFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });

  return (
    <div className="bg-brand-light rounded-xl shadow-lg p-5 flex flex-col justify-between transition-transform transform hover:scale-105 hover:shadow-2xl">
      <div>
        <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-slate-100">{box.goal}</h3>
            <button 
                onClick={() => onDelete(box.id)}
                className="text-slate-500 hover:text-red-500 transition-colors"
                aria-label={`Delete ${box.goal} moneybox`}
            >
                <TrashIcon className="w-5 h-5" />
            </button>
        </div>
        <p className="text-slate-400 text-sm mb-4">
          Target: {currencyFormatter.format(box.target)}
        </p>
        
        <div className="mb-2">
          <div className="flex justify-between text-slate-200 mb-1">
            <span className="font-semibold">{currencyFormatter.format(box.currentAmount)}</span>
            <span>{progressPercentage}%</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>
      
      <div className="mt-6 flex flex-col space-y-2">
        <div className="flex space-x-2">
            <button
                onClick={() => onDeposit(box.id)}
                className="flex-1 flex items-center justify-center px-4 py-2 bg-brand-accent text-white rounded-md hover:bg-brand-accent-dark transition"
            >
                <ArrowUpIcon className="w-5 h-5 mr-2" />
                Deposit
            </button>
            <button
                onClick={() => onWithdraw(box.id)}
                className="flex-1 flex items-center justify-center px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition disabled:bg-slate-500 disabled:cursor-not-allowed"
                disabled={box.currentAmount <= 0}
            >
                <ArrowDownIcon className="w-5 h-5 mr-2" />
                Withdraw
            </button>
        </div>
        <button 
            onClick={() => onViewHistory(box.id)}
            className="w-full px-4 py-2 bg-slate-600 text-slate-200 rounded-md hover:bg-slate-700 transition-colors"
        >
            View History
        </button>
      </div>
    </div>
  );
};

export default MoneyBoxCard;
