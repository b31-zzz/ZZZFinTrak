import React from 'react';
import { ArrowDown, ArrowUp, Wallet } from 'lucide-react';
import { Currency } from '../types';
import { CURRENCY_SYMBOLS } from '../constants';

interface DashboardProps {
  income: number;
  expense: number;
  balance: number;
  currency: Currency;
}

export const Dashboard: React.FC<DashboardProps> = ({ income, expense, balance, currency }) => {
  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount) + ' ' + CURRENCY_SYMBOLS[currency];
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Income Card */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col justify-between relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <ArrowUp size={48} className="text-success" />
        </div>
        <div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Общие доходы</p>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-2">{formatMoney(income)}</h3>
        </div>
        <div className="mt-4 flex items-center gap-2 text-success text-sm font-medium">
          <div className="p-1 bg-success/10 rounded-full">
            <ArrowUp size={14} />
          </div>
          <span>Поступления</span>
        </div>
      </div>

      {/* Expense Card */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col justify-between relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <ArrowDown size={48} className="text-danger" />
        </div>
        <div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Общие расходы</p>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-2">{formatMoney(expense)}</h3>
        </div>
        <div className="mt-4 flex items-center gap-2 text-danger text-sm font-medium">
          <div className="p-1 bg-danger/10 rounded-full">
            <ArrowDown size={14} />
          </div>
          <span>Траты</span>
        </div>
      </div>

      {/* Balance Card */}
      <div className="bg-gradient-to-br from-primary to-purple-600 p-6 rounded-2xl shadow-lg shadow-primary/25 text-white flex flex-col justify-between relative overflow-hidden">
        <div className="absolute -bottom-4 -right-4 opacity-20">
          <Wallet size={96} />
        </div>
        <div className="flex-1 flex flex-col justify-center">
          <p className="text-indigo-100 text-sm font-medium">Текущий баланс</p>
          <h3 className="text-3xl font-bold mt-2">{formatMoney(balance)}</h3>
        </div>
      </div>
    </div>
  );
};