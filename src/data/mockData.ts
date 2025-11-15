import { BudgetCategory, Transaction } from '../types';

export const transactions: Transaction[] = [
  {
    id: 'trx-001',
    merchant: 'Surf & Co',
    category: 'Matériel',
    amount: 120.5,
    date: '2025-11-01',
    status: 'processed',
  },
  {
    id: 'trx-002',
    merchant: 'Blue Cafe',
    category: 'Restaurants',
    amount: 18.9,
    date: '2025-11-04',
    status: 'processed',
  },
  {
    id: 'trx-003',
    merchant: 'Aqua Market',
    category: 'Courses',
    amount: 86.3,
    date: '2025-11-05',
    status: 'flagged',
  },
  {
    id: 'trx-004',
    merchant: 'Windsurf Club',
    category: 'Abonnements',
    amount: 45,
    date: '2025-11-06',
    status: 'pending',
  },
];

export const budgetCategories: BudgetCategory[] = [
  {
    id: 'budget-1',
    label: 'Vie courante',
    spent: 640,
    limit: 900,
    accent: '#1A73E8',
  },
  {
    id: 'budget-2',
    label: 'Mobilité',
    spent: 180,
    limit: 300,
    accent: '#17C3B2',
  },
  {
    id: 'budget-3',
    label: 'Fun & Surf',
    spent: 220,
    limit: 400,
    accent: '#FF6B6B',
  },
];
