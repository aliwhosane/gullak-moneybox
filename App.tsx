
import React, { useState } from 'react';
import { MoneyBox, Transaction } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import MoneyBoxCard from './components/MoneyBoxCard';
import AddMoneyBoxModal from './components/AddMoneyBoxModal';
import TransactionModal from './components/TransactionModal';
import { PlusIcon, PiggyBankIcon } from './components/Icons';
import MoneyBoxDetails from './components/MoneyBoxDetails';

const App: React.FC = () => {
  const [moneyBoxes, setMoneyBoxes] = useLocalStorage<MoneyBox[]>('moneyBoxes', []);
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [isTransactionModalOpen, setTransactionModalOpen] = useState(false);
  const [selectedBoxId, setSelectedBoxId] = useState<string | null>(null);
  const [transactionType, setTransactionType] = useState<'deposit' | 'withdraw'>('deposit');
  const [viewingBoxId, setViewingBoxId] = useState<string | null>(null);

  const handleAddMoneyBox = (newBoxData: Omit<MoneyBox, 'id' | 'currentAmount' | 'transactions' | 'createdAt'>) => {
    const newBox: MoneyBox = {
      ...newBoxData,
      id: crypto.randomUUID(),
      currentAmount: 0,
      transactions: [],
      createdAt: new Date().toISOString(),
    };
    setMoneyBoxes([...moneyBoxes, newBox]);
  };

  const handleDeleteMoneyBox = (boxId: string) => {
    if (window.confirm('Are you sure you want to delete this MoneyBox? This action cannot be undone.')) {
        setMoneyBoxes(moneyBoxes.filter(box => box.id !== boxId));
    }
  };

  const openTransactionModal = (boxId: string, type: 'deposit' | 'withdraw') => {
    setSelectedBoxId(boxId);
    setTransactionType(type);
    setTransactionModalOpen(true);
  };

  const handleSaveTransaction = (transactionData: Omit<Transaction, 'id' | 'date'>) => {
    if (!selectedBoxId) return;

    const newTransaction: Transaction = {
      ...transactionData,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };

    setMoneyBoxes(moneyBoxes.map(box => {
      if (box.id === selectedBoxId) {
        const newAmount = transactionData.type === 'deposit' 
          ? box.currentAmount + transactionData.amount 
          : box.currentAmount - transactionData.amount;
        return {
          ...box,
          currentAmount: newAmount,
          transactions: [...box.transactions, newTransaction]
        };
      }
      return box;
    }));
  };
  
  const selectedBox = moneyBoxes.find(box => box.id === selectedBoxId);
  const viewingBox = moneyBoxes.find(box => box.id === viewingBoxId);

  if (viewingBox) {
    return (
        <main className="min-h-screen bg-brand-dark p-4 sm:p-6 lg:p-8">
            <MoneyBoxDetails box={viewingBox} onBack={() => setViewingBoxId(null)} />
        </main>
    );
  }

  return (
    <>
      <main className="min-h-screen bg-brand-dark p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <header className="flex flex-col sm:flex-row justify-between items-center mb-8">
            <div className="flex items-center mb-4 sm:mb-0">
                <PiggyBankIcon className="w-12 h-12 text-brand-accent mr-3" />
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-100">My MoneyBoxes</h1>
            </div>
            <button
              onClick={() => setAddModalOpen(true)}
              className="w-full sm:w-auto flex items-center justify-center px-5 py-3 bg-brand-accent text-white font-semibold rounded-lg shadow-md hover:bg-brand-accent-dark transition-transform transform hover:scale-105"
            >
              <PlusIcon className="w-6 h-6 mr-2" />
              New MoneyBox
            </button>
          </header>

          {moneyBoxes.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-slate-400">You don't have any MoneyBoxes yet.</p>
              <p className="text-slate-500 mt-2">Click "New MoneyBox" to create your first savings goal!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {moneyBoxes.sort((a,b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()).map(box => (
                <MoneyBoxCard
                  key={box.id}
                  box={box}
                  onDeposit={openTransactionModal}
                  onWithdraw={openTransactionModal}
                  onDelete={handleDeleteMoneyBox}
                  onViewHistory={setViewingBoxId}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <AddMoneyBoxModal
        isOpen={isAddModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSave={handleAddMoneyBox}
      />
      
      {selectedBox && (
        <TransactionModal
            isOpen={isTransactionModalOpen}
            onClose={() => setTransactionModalOpen(false)}
            onSave={handleSaveTransaction}
            type={transactionType}
            currentAmount={selectedBox.currentAmount}
        />
      )}
    </>
  );
};

export default App;
