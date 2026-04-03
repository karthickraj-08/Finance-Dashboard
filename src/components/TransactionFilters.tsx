import type { Category, Filters } from '../types/finance'

type TransactionFiltersProps = {
  filters: Filters
  categories: Category[]
  onChange: (next: Filters) => void
}

export const TransactionFilters = ({
  filters,
  categories,
  onChange,
}: TransactionFiltersProps) => {
  return (
    <section className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2 lg:grid-cols-4">
      <input
        placeholder="Search by note, date, category..."
        value={filters.search}
        onChange={(event) => onChange({ ...filters, search: event.target.value })}
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-sky-200 focus:ring dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      />

      <select
        value={filters.type}
        onChange={(event) =>
          onChange({ ...filters, type: event.target.value as Filters['type'] })
        }
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-sky-200 focus:ring dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select
        value={filters.category}
        onChange={(event) =>
          onChange({ ...filters, category: event.target.value as Filters['category'] })
        }
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-sky-200 focus:ring dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      >
        <option value="all">All Categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <select
        value={filters.sortBy}
        onChange={(event) =>
          onChange({ ...filters, sortBy: event.target.value as Filters['sortBy'] })
        }
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-sky-200 focus:ring dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      >
        <option value="date_desc">Newest Date</option>
        <option value="date_asc">Oldest Date</option>
        <option value="amount_desc">Highest Amount</option>
        <option value="amount_asc">Lowest Amount</option>
      </select>
    </section>
  )
}
