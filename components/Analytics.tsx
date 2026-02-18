import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Transaction, CategoryMap, Currency, TransactionType } from '../types';
import { COLORS, CURRENCY_SYMBOLS } from '../constants';

interface AnalyticsProps {
  transactions: Transaction[];
  categories: CategoryMap;
  currency: Currency;
}

export const Analytics: React.FC<AnalyticsProps> = ({ transactions, currency }) => {
  
  const getData = (type: TransactionType) => {
    const data: Record<string, number> = {};
    transactions
      .filter(t => t.type === type)
      .forEach(t => {
        data[t.category] = (data[t.category] || 0) + t.amount;
      });

    return Object.entries(data)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value); // Sort descending
  };

  const incomeData = useMemo(() => getData('income'), [transactions]);
  const expenseData = useMemo(() => getData('expense'), [transactions]);

  const renderChart = (title: string, data: { name: string; value: number }[]) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col items-center">
      <h3 className="text-lg font-semibold mb-6 text-slate-800 dark:text-slate-200 w-full text-left">{title}</h3>
      
      {data.length > 0 ? (
        <div className="w-full h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number) => `${value.toLocaleString()} ${CURRENCY_SYMBOLS[currency]}`}
                contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
                }}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="w-full h-[300px] flex items-center justify-center text-slate-400 text-sm">
          Нет данных
        </div>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {renderChart('Расходы по категориям', expenseData)}
      {renderChart('Доходы по категориям', incomeData)}
    </div>
  );
};
