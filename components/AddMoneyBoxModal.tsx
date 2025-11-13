
import React, { useState } from 'react';
import Modal from './Modal';
import { MoneyBox } from '../types';

interface AddMoneyBoxModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newBox: Omit<MoneyBox, 'id' | 'currentAmount' | 'transactions' | 'createdAt'>) => void;
}

const AddMoneyBoxModal: React.FC<AddMoneyBoxModalProps> = ({ isOpen, onClose, onSave }) => {
  const [goal, setGoal] = useState('');
  const [target, setTarget] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    const targetAmount = parseFloat(target);
    if (!goal.trim()) {
      setError('Goal name is required.');
      return;
    }
    if (isNaN(targetAmount) || targetAmount <= 0) {
      setError('Please enter a valid target amount greater than zero.');
      return;
    }

    onSave({ goal, target: targetAmount });
    setGoal('');
    setTarget('');
    setError('');
    onClose();
  };
  
  const handleClose = () => {
    setGoal('');
    setTarget('');
    setError('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create New MoneyBox">
      <div className="space-y-4">
        <div>
          <label htmlFor="goal" className="block text-sm font-medium text-slate-300 mb-1">Goal Name</label>
          <input
            type="text"
            id="goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="e.g., New Laptop"
            className="w-full bg-brand-dark border border-slate-600 rounded-md p-2 text-white focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition"
          />
        </div>
        <div>
          <label htmlFor="target" className="block text-sm font-medium text-slate-300 mb-1">Target Amount ($)</label>
          <input
            type="number"
            id="target"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="e.g., 1500"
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
                className="px-4 py-2 bg-brand-accent text-white rounded-md hover:bg-brand-accent-dark transition"
            >
                Create
            </button>
        </div>
      </div>
    </Modal>
  );
};

export default AddMoneyBoxModal;
