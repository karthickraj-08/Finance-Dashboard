import { useEffect, useMemo, useState } from 'react'
import { InsightsPanel } from './components/InsightsPanel'
import { OverviewCards } from './components/OverviewCards'
import { RoleSwitcher } from './components/RoleSwitcher'
import { SpendingCharts } from './components/SpendingCharts'
import { TransactionFilters } from './components/TransactionFilters'
import { TransactionForm } from './components/TransactionForm'
import { TransactionsTable } from './components/TransactionsTable'
import { mockTransactions } from './data/mockTransactions'
import type { Category, Filters, Role, Theme, Transaction } from './types/finance'
import {
  buildBalanceTrendData,
  buildExpenseCategoryData,
  filterTransactions,
  getSummary,
} from './utils/finance'
import { getInsights } from './utils/insights'

const categoryOptions: Category[] = [
  'Salary',
  'Freelance',
  'Food',
  'Travel',
  'Housing',
  'Utilities',
  'Entertainment',
  'Health',
  'Shopping',
]

const initialFilters: Filters = {
  search: '',
  type: 'all',
  category: 'all',
  sortBy: 'date_desc',
}

const createTransactionId = () => {
  return `t-${Math.random().toString(16).slice(2)}-${Date.now()}`
}

const getInitialTheme = (): Theme => {
  const storedTheme = localStorage.getItem('theme')

  if (storedTheme === 'dark' || storedTheme === 'light') {
    return storedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [role, setRole] = useState<Role>('viewer')
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions)
  const [filters, setFilters] = useState<Filters>(initialFilters)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const summary = useMemo(() => getSummary(transactions), [transactions])

  const filteredTransactions = useMemo(
    () => filterTransactions(transactions, filters),
    [transactions, filters],
  )

  const trendData = useMemo(
    () => buildBalanceTrendData(transactions),
    [transactions],
  )

  const categoryData = useMemo(
    () => buildExpenseCategoryData(transactions),
    [transactions],
  )

  const insights = useMemo(() => getInsights(transactions), [transactions])

  const isAdmin = role === 'admin'

  const handleSubmitTransaction = (
    formValue: Omit<Transaction, 'id'>,
    id?: string,
  ) => {
    if (!isAdmin) {
      return
    }

    if (id) {
      setTransactions((current) =>
        current.map((item) => (item.id === id ? { ...formValue, id } : item)),
      )
      setEditingTransaction(null)
      return
    }

    setTransactions((current) => [{ ...formValue, id: createTransactionId() }, ...current])
  }

  const handleRoleChange = (nextRole: Role) => {
    setRole(nextRole)

    if (nextRole === 'viewer') {
      setEditingTransaction(null)
    }
  }

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 sm:p-6 lg:p-8">
        <header className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold sm:text-2xl">Finance Dashboard</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Track your balance, review transactions, and spot spending patterns.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>
            <RoleSwitcher role={role} onRoleChange={handleRoleChange} />
          </div>
        </header>

        <OverviewCards
          balance={summary.balance}
          income={summary.income}
          expenses={summary.expenses}
        />

        <SpendingCharts trendData={trendData} categoryData={categoryData} />

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Transactions</h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {filteredTransactions.length} result(s)
            </span>
          </div>

          <TransactionFilters
            filters={filters}
            categories={categoryOptions}
            onChange={setFilters}
          />

          {isAdmin ? (
            <TransactionForm
              categories={categoryOptions}
              editingTransaction={editingTransaction}
              onSubmit={handleSubmitTransaction}
              onCancelEdit={() => setEditingTransaction(null)}
            />
          ) : null}

          <TransactionsTable
            transactions={filteredTransactions}
            canEdit={isAdmin}
            onEdit={setEditingTransaction}
          />
        </section>

        <InsightsPanel
          topCategory={insights.topCategory}
          monthlyComparison={insights.monthlyComparison}
          note={insights.note}
        />
      </div>
    </main>
  )
}

export default App
