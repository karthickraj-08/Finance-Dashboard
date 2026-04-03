export type TransactionType = 'income' | 'expense'

export type Role = 'viewer' | 'admin'

export type Theme = 'light' | 'dark'

export type Category =
  | 'Salary'
  | 'Freelance'
  | 'Food'
  | 'Travel'
  | 'Housing'
  | 'Utilities'
  | 'Entertainment'
  | 'Health'
  | 'Shopping'

export type Transaction = {
  id: string
  date: string
  amount: number
  category: Category
  type: TransactionType
  note: string
}

export type SortOption =
  | 'date_desc'
  | 'date_asc'
  | 'amount_desc'
  | 'amount_asc'

export type Filters = {
  search: string
  type: 'all' | TransactionType
  category: 'all' | Category
  sortBy: SortOption
}
