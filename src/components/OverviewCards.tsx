import { formatCurrency } from '../utils/finance'

type OverviewCardsProps = {
  balance: number
  income: number
  expenses: number
}

export const OverviewCards = ({
  balance,
  income,
  expenses,
}: OverviewCardsProps) => {
  const cards = [
    {
      label: 'Total Balance',
      value: formatCurrency(balance),
      accent: 'text-slate-900 dark:text-slate-100',
    },
    {
      label: 'Income',
      value: formatCurrency(income),
      accent: 'text-emerald-600',
    },
    {
      label: 'Expenses',
      value: formatCurrency(expenses),
      accent: 'text-rose-600',
    },
  ]

  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((item) => (
        <article
          key={item.label}
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <p className="text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
          <p className={`mt-2 text-2xl font-bold ${item.accent}`}>{item.value}</p>
        </article>
      ))}
    </section>
  )
}
