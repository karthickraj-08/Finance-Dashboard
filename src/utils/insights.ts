import type { Transaction } from '../types/finance'
import { formatCurrency } from './finance'

type InsightResult = {
  topCategory: string
  monthlyComparison: string
  note: string
}

const toMonthKey = (date: string) => date.slice(0, 7)

export const getInsights = (transactions: Transaction[]): InsightResult => {
  const expenses = transactions.filter((item) => item.type === 'expense')

  if (expenses.length === 0) {
    return {
      topCategory: 'No spending data yet.',
      monthlyComparison: 'Add expense transactions to compare months.',
      note: 'You currently have no expense insights.',
    }
  }

  const byCategory = expenses.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + item.amount
    return acc
  }, {})

  const [topCategory, topAmount] = Object.entries(byCategory).sort(
    (a, b) => b[1] - a[1],
  )[0]

  const byMonth = expenses.reduce<Record<string, number>>((acc, item) => {
    const month = toMonthKey(item.date)
    acc[month] = (acc[month] ?? 0) + item.amount
    return acc
  }, {})

  const months = Object.keys(byMonth).sort((a, b) => a.localeCompare(b))
  const currentMonth = months[months.length - 1]
  const previousMonth = months[months.length - 2]

  if (!currentMonth || !previousMonth) {
    return {
      topCategory: `${topCategory} is your highest spending category.`,
      monthlyComparison: 'At least two months of data are needed for comparison.',
      note: `You spent most on ${topCategory} so far.`,
    }
  }

  const currentTotal = byMonth[currentMonth]
  const previousTotal = byMonth[previousMonth]
  const difference = currentTotal - previousTotal
  const percent =
    previousTotal === 0 ? 100 : Math.round((Math.abs(difference) / previousTotal) * 100)

  const comparisonDirection =
    difference > 0 ? 'increased' : difference < 0 ? 'decreased' : 'stayed the same'

  const monthlyComparison =
    difference === 0
      ? `Your expenses stayed the same compared with ${previousMonth}.`
      : `Your expenses ${comparisonDirection} by ${percent}% compared with ${previousMonth}.`

  return {
    topCategory: `${topCategory} is your highest spending category (${formatCurrency(topAmount)}).`,
    monthlyComparison,
    note: `You spent most on ${topCategory} this month.`,
  }
}
