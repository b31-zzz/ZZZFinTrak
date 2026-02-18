import { CategoryMap, Currency } from './types';

export const DEFAULT_CURRENCY: Currency = 'UZS';

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  UZS: 'сум',
  USD: '$',
  RUB: '₽',
};

export const DEFAULT_CATEGORIES: CategoryMap = {
  income: [
    'Зарплата',
    'Фриланс',
    'Подарки',
    'Инвестиции',
    'Перенос остатка',
    'Другое'
  ],
  expense: [
    'Еда и продукты',
    'Транспорт',
    'Жилье',
    'Развлечения',
    'Здоровье',
    'Образование',
    'Покупки',
    'Связь и интернет',
    'Другое'
  ]
};

export const COLORS = [
  '#6366f1', // Indigo
  '#ec4899', // Pink
  '#10b981', // Emerald
  '#f59e0b', // Amber
  '#3b82f6', // Blue
  '#8b5cf6', // Violet
  '#ef4444', // Red
  '#14b8a6', // Teal
  '#f97316', // Orange
  '#64748b', // Slate
];
