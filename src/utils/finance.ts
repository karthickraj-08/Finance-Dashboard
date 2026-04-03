import type { Filters, SortOption, Transaction } from '../types/finance'

export const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export const formatCurrency = (amount: number) => currencyFormatter.format(amount)

export const getSummary = (transactions: Transaction[]) => {
  const income = transactions
    .filter((item) => item.type === 'income')
    .reduce((total, item) => total + item.amount, 0)

  const expenses = transactions
    .filter((item) => item.type === 'expense')
    .reduce((total, item) => total + item.amount, 0)

  return {
    income,
    expenses,
    balance: income - expenses,
  }
}

const sortTransactions = (transactions: Transaction[], sortBy: SortOption) => {
  const sorted = [...transactions]

  sorted.sort((left, right) => {
    if (sortBy === 'date_asc') {
      return left.date.localeCompare(right.date)
    }

    if (sortBy === 'date_desc') {
      return right.date.localeCompare(left.date)
    }

    if (sortBy === 'amount_asc') {
      return left.amount - right.amount
    }

    return right.amount - left.amount
  })

  return sorted
}

export const filterTransactions = (
  transactions: Transaction[],
  filters: Filters,
): Transaction[] => {
  const query = filters.search.trim().toLowerCase()

  const filtered = transactions.filter((item) => {
    const typeMatch = filters.type === 'all' || item.type === filters.type
    const categoryMatch =
      filters.category === 'all' || item.category === filters.category

    const searchMatch =
      query.length === 0 ||
      item.category.toLowerCase().includes(query) ||
      item.note.toLowerCase().includes(query) ||
      item.date.includes(query)

    return typeMatch && categoryMatch && searchMatch
  })

  return sortTransactions(filtered, filters.sortBy)
}

export const buildBalanceTrendData = (transactions: Transaction[]) => {
  const sorted = [...transactions].sort((a, b) => a.date.localeCompare(b.date))

  let runningBalance = 0

  return sorted.map((item) => {
    runningBalance += item.type === 'income' ? item.amount : -item.amount

    return {
      date: item.date.slice(5),
      balance: runningBalance,
    }
  })
}

export const buildExpenseCategoryData = (transactions: Transaction[]) => {
  const totals = transactions
    .filter((item) => item.type === 'expense')
    .reduce<Record<string, number>>((acc, item) => {
      acc[item.category] = (acc[item.category] ?? 0) + item.amount
      return acc
    }, {})

  return Object.entries(totals).map(([category, amount]) => ({
    category,
    amount,
  }))
}
