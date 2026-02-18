import React from 'react';
import { Trash2, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { Transaction, Currency } from '../types';
import { CURRENCY_SYMBOLS } from '../constants';

interface TransactionListProps {
  transactions: Transaction[];
  currency: Currency;
  onDelete: (id: string) => void;
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions, currency, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
        <p>Записей за этот период нет</p>
      </div>
    );
  }

  const formatMoney = (amount: number, type: 'income' | 'expense') => {
    return (type === 'income' ? '+ ' : '- ') + 
      new Intl.NumberFormat('ru-RU', {
        style: 'decimal',
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(amount) + ' ' + CURRENCY_SYMBOLS[currency];
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        {/* Simple Table Header for Print */}
        <div className="hidden print:grid grid-cols-4 font-bold p-4 border-b border-black">
            <span>Дата</span>
            <span>Категория</span>
            <span>Сумма</span>
            <span>Тип</span>
        </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-700">
        {transactions.map((t) => (
          <div key={t.id} className="group p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
            
            <div className="flex items-center gap-4">
              <div className={`p-2.5 rounded-full ${
                t.type === 'income' 
                  ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' 
                  : 'bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400'
              } print:hidden`}>
                {t.type === 'income' ? <ArrowUpRight size={20} /> : <ArrowDownLeft size={20} />}
              </div>
              
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{t.category}</p>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{new Date(t.date).toLocaleDateString('ru')}</span>
                  {t.note && (
                    <>
                      <span className="w-1 h-1 bg-slate-300 rounded-full" />
                      <span className="truncate max-w-[120px]">{t.note}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className={`font-bold whitespace-nowrap ${
                t.type === 'income' 
                  ? 'text-emerald-600 dark:text-emerald-400' 
                  : 'text-rose-600 dark:text-rose-400'
              }`}>
                {formatMoney(t.amount, t.type)}
              </span>
              <button 
                onClick={() => onDelete(t.id)}
                className="p-2 text-slate-400 hover:text-danger hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 print:hidden"
                aria-label="Удалить"
              >
                <Trash2 size={18} />
              </button>
            </div>

            {/* Print Friendly Row (Hidden by default, shown on print) */}
            <div className="hidden print:contents text-xs text-black">
               <div>{new Date(t.date).toLocaleDateString()}</div>
               <div>{t.category}</div>
               <div>{t.amount}</div>
               <div>{t.type === 'income' ? 'Доход' : 'Расход'}</div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};
