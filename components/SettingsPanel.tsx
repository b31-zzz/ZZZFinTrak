import React, { useState } from 'react';
import { Plus, X, Globe } from 'lucide-react';
import { AppState, CategoryMap, Currency } from '../types';

interface SettingsPanelProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ state, setState }) => {
  const [newCatIncome, setNewCatIncome] = useState('');
  const [newCatExpense, setNewCatExpense] = useState('');

  const changeCurrency = (c: Currency) => {
    setState(prev => ({ ...prev, currency: c }));
    // Ideally update all transactions to new currency symbol, 
    // but typically one would convert values. 
    // For this simple app, we just switch the symbol displayed.
  };

  const addCategory = (type: 'income' | 'expense', value: string) => {
    if (!value.trim()) return;
    if (state.categories[type].includes(value)) return;

    setState(prev => ({
      ...prev,
      categories: {
        ...prev.categories,
        [type]: [...prev.categories[type], value]
      }
    }));
    if (type === 'income') setNewCatIncome('');
    else setNewCatExpense('');
  };

  const removeCategory = (type: 'income' | 'expense', value: string) => {
    setState(prev => ({
      ...prev,
      categories: {
        ...prev.categories,
        [type]: prev.categories[type].filter(c => c !== value)
      }
    }));
  };

  return (
    <div className="space-y-6">
      
      {/* Currency */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 rounded-lg">
            <Globe size={20} />
          </div>
          <h3 className="text-lg font-semibold">Валюта</h3>
        </div>
        
        <div className="flex gap-2">
          {(['UZS', 'USD', 'RUB'] as Currency[]).map(cur => (
            <button
              key={cur}
              onClick={() => changeCurrency(cur)}
              className={`px-4 py-2 rounded-xl font-medium transition-all ${
                state.currency === cur
                  ? 'bg-primary text-white shadow-lg shadow-primary/25'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              {cur}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-400 mt-2">Примечание: Смена валюты не конвертирует суммы в истории.</p>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Expense Categories */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
           <h3 className="text-lg font-semibold mb-4 text-rose-500">Категории расходов</h3>
           <div className="flex gap-2 mb-4">
             <input 
               type="text" 
               value={newCatExpense}
               onChange={(e) => setNewCatExpense(e.target.value)}
               placeholder="Новая категория..."
               className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
               onKeyDown={(e) => e.key === 'Enter' && addCategory('expense', newCatExpense)}
             />
             <button 
               onClick={() => addCategory('expense', newCatExpense)}
               className="bg-rose-500 hover:bg-rose-600 text-white p-2 rounded-lg"
             >
               <Plus size={20} />
             </button>
           </div>
           <div className="flex flex-wrap gap-2">
             {state.categories.expense.map(cat => (
               <div key={cat} className="group flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-700 rounded-full text-sm">
                 <span>{cat}</span>
                 <button onClick={() => removeCategory('expense', cat)} className="text-slate-400 hover:text-rose-500">
                   <X size={14} />
                 </button>
               </div>
             ))}
           </div>
        </div>

        {/* Income Categories */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
           <h3 className="text-lg font-semibold mb-4 text-emerald-500">Категории доходов</h3>
           <div className="flex gap-2 mb-4">
             <input 
               type="text" 
               value={newCatIncome}
               onChange={(e) => setNewCatIncome(e.target.value)}
               placeholder="Новая категория..."
               className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
               onKeyDown={(e) => e.key === 'Enter' && addCategory('income', newCatIncome)}
             />
             <button 
               onClick={() => addCategory('income', newCatIncome)}
               className="bg-emerald-500 hover:bg-emerald-600 text-white p-2 rounded-lg"
             >
               <Plus size={20} />
             </button>
           </div>
           <div className="flex flex-wrap gap-2">
             {state.categories.income.map(cat => (
               <div key={cat} className="group flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-700 rounded-full text-sm">
                 <span>{cat}</span>
                 <button onClick={() => removeCategory('income', cat)} className="text-slate-400 hover:text-emerald-500">
                   <X size={14} />
                 </button>
               </div>
             ))}
           </div>
        </div>
      </div>

    </div>
  );
};
