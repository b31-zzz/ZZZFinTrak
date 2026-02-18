import React, { useState } from 'react';
import { Transaction, CategoryMap, TransactionType } from '../types';

interface TransactionFormProps {
  categories: CategoryMap;
  onSubmit: (t: Omit<Transaction, 'id'>) => void;
  onCancel: () => void;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({ categories, onSubmit, onCancel }) => {
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  // Default to today
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !category) return;

    onSubmit({
      type,
      amount: parseFloat(amount),
      category,
      date: new Date(date).toISOString(),
      note,
      currency: 'UZS' as any 
    });
    
    // Reset
    setAmount('');
    setNote('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      
      {/* Type Toggle */}
      <div className="grid grid-cols-2 gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
        <button
          type="button"
          onClick={() => { setType('expense'); setCategory(''); }}
          className={`py-2 px-4 rounded-lg text-sm font-medium transition-all ${
            type === 'expense' 
              ? 'bg-white dark:bg-slate-700 text-danger shadow-sm' 
              : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          Расход
        </button>
        <button
          type="button"
          onClick={() => { setType('income'); setCategory(''); }}
          className={`py-2 px-4 rounded-lg text-sm font-medium transition-all ${
            type === 'income' 
              ? 'bg-white dark:bg-slate-700 text-success shadow-sm' 
              : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          Доход
        </button>
      </div>

      {/* Amount & Date */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-500">Сумма</label>
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            required
            min="0"
            step="0.01"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-500">Дата</label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            required
          />
        </div>
      </div>

      {/* Category */}
      <div className="space-y-1">
        <label className="text-xs font-medium text-slate-500">Категория</label>
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all appearance-none"
          required
        >
          <option value="" disabled>Выберите категорию</option>
          {categories[type].map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Note */}
      <div className="space-y-1">
        <label className="text-xs font-medium text-slate-500">Примечание (опционально)</label>
        <input
          type="text"
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="Например: Обед в кафе"
          className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
        />
      </div>

      {/* Actions */}
      <div className="pt-2 flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          Отмена
        </button>
        <button
          type="submit"
          className={`flex-1 py-3 px-4 rounded-xl text-white font-medium shadow-lg transition-all active:scale-95 ${
            type === 'income' 
              ? 'bg-success hover:bg-success/90 shadow-success/25' 
              : 'bg-danger hover:bg-danger/90 shadow-danger/25'
          }`}
        >
          Сохранить
        </button>
      </div>
    </form>
  );
};
