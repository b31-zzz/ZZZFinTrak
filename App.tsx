import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  PieChart as PieChartIcon, 
  Settings, 
  Moon, 
  Sun, 
  Plus, 
  Wallet,
  ArrowRight
} from 'lucide-react';
import { Transaction, AppState } from './types';
import { DEFAULT_CATEGORIES, DEFAULT_CURRENCY } from './constants';
import { Dashboard } from './components/Dashboard';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { Analytics } from './components/Analytics';
import { SettingsPanel } from './components/SettingsPanel';

// Utility for local storage
const loadState = (): AppState => {
  const saved = localStorage.getItem('finance_tracker_data');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        categories: parsed.categories || DEFAULT_CATEGORIES,
        initialBalance: typeof parsed.initialBalance === 'number' ? parsed.initialBalance : 0
      };
    } catch (e) {
      console.error("Failed to load state", e);
    }
  }
  return {
    transactions: [],
    categories: DEFAULT_CATEGORIES,
    currency: DEFAULT_CURRENCY,
    theme: 'light',
    initialBalance: 0
  };
};

export default function App() {
  const [state, setState] = useState<AppState>(loadState);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'analytics' | 'settings'>('dashboard');
  const [showAddModal, setShowAddModal] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem('finance_tracker_data', JSON.stringify(state));
    
    // Apply theme
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state]);

  // Derived state: All transactions (sorted by date)
  const transactions = useMemo(() => {
    return [...state.transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [state.transactions]);

  // Derived state: Totals (Income and Expense from *current* transactions)
  const totals = useMemo(() => {
    return transactions.reduce((acc, t) => {
      if (t.type === 'income') acc.income += t.amount;
      else acc.expense += t.amount;
      return acc;
    }, { income: 0, expense: 0 });
  }, [transactions]);

  // Balance = Initial Balance (from previous month) + Income - Expense
  const balance = (state.initialBalance || 0) + totals.income - totals.expense;

  // Actions
  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...t,
      id: crypto.randomUUID(),
    };
    setState(prev => ({
      ...prev,
      transactions: [...prev.transactions, newTransaction]
    }));
    setShowAddModal(false);
  };

  const deleteTransaction = (id: string) => {
    setState(prev => ({
      ...prev,
      transactions: prev.transactions.filter(t => t.id !== id)
    }));
  };

  const toggleTheme = () => {
    setState(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };

  const handleStartNewMonth = () => {
    // We snapshot the current balance to be the starting point of the new month
    const newInitialBalance = balance;

    setState(prev => ({
      ...prev,
      initialBalance: newInitialBalance,
      transactions: [] // Clear all history
    }));
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary text-white rounded-xl">
              <Wallet size={24} />
            </div>
            <h1 className="text-xl font-bold hidden sm:block bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              FinTrack
            </h1>
          </div>

          <div className="flex items-center gap-2">
             <button 
                onClick={handleStartNewMonth}
                className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all text-slate-700 dark:text-slate-200 shadow-sm hover:shadow-md active:scale-95"
                title="Очистить историю и перенести текущий баланс"
             >
                <span>Новый месяц</span>
                <ArrowRight size={16} />
             </button>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={toggleTheme}
              className="p-2 text-slate-500 hover:text-yellow-500 dark:text-slate-400 dark:hover:text-yellow-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors no-print"
            >
              {state.theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        
        {/* Navigation Tabs (Mobile/Desktop mixed) */}
        <div className="flex justify-center space-x-1 sm:justify-start overflow-x-auto no-print">
          {[
            { id: 'dashboard', label: 'Дашборд', icon: LayoutDashboard },
            { id: 'analytics', label: 'Аналитика', icon: PieChartIcon },
            { id: 'settings', label: 'Настройки', icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id 
                  ? 'bg-primary text-white shadow-lg shadow-primary/25' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Dashboard 
              income={totals.income} 
              expense={totals.expense} 
              balance={balance} 
              currency={state.currency}
            />
            
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">История операций</h2>
                <button 
                    onClick={() => setShowAddModal(true)}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-lg shadow-primary/25 no-print"
                >
                    <Plus size={18} />
                    Добавить
                </button>
            </div>

            <TransactionList 
              transactions={transactions} 
              currency={state.currency} 
              onDelete={deleteTransaction}
            />
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
             <Analytics 
                transactions={transactions} 
                categories={state.categories} 
                currency={state.currency}
             />
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SettingsPanel 
                state={state} 
                setState={setState} 
            />
          </div>
        )}
      </main>

      {/* Floating Action Button (Mobile) */}
      <button
        onClick={() => setShowAddModal(true)}
        className="md:hidden fixed bottom-6 right-6 z-40 bg-primary text-white p-4 rounded-full shadow-xl shadow-primary/30 active:scale-95 transition-transform no-print"
      >
        <Plus size={24} />
      </button>

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <h3 className="font-semibold text-lg">Новая запись</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="p-4">
              <TransactionForm 
                categories={state.categories} 
                onSubmit={addTransaction} 
                onCancel={() => setShowAddModal(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Print Footer */}
      <div className="hidden print:block fixed bottom-0 left-0 w-full text-center text-slate-400 text-xs p-4">
        Сформировано в FinTrack Pro • {new Date().toLocaleDateString('ru')}
      </div>
    </div>
  );
}