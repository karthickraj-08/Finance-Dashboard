import { type FormEvent, useEffect, useState } from 'react'
import type { Category, Transaction, TransactionType } from '../types/finance'

type TransactionFormProps = {
  categories: Category[]
  editingTransaction: Transaction | null
  onSubmit: (transaction: Omit<Transaction, 'id'>, id?: string) => void
  onCancelEdit: () => void
}

type FormState = {
  date: string
  amount: string
  category: Category
  type: TransactionType
  note: string
}

const toFormState = (
  transaction: Transaction | null,
  fallbackCategory: Category,
): FormState => {
  if (!transaction) {
    return {
      date: '',
      amount: '',
      category: fallbackCategory,
      type: 'expense',
      note: '',
    }
  }

  return {
    date: transaction.date,
    amount: String(transaction.amount),
    category: transaction.category,
    type: transaction.type,
    note: transaction.note,
  }
}

export const TransactionForm = ({
  categories,
  editingTransaction,
  onSubmit,
  onCancelEdit,
}: TransactionFormProps) => {
  const [form, setForm] = useState<FormState>(
    toFormState(editingTransaction, categories[0]),
  )

  useEffect(() => {
    setForm(toFormState(editingTransaction, categories[0]))
  }, [editingTransaction, categories])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!form.date || !form.amount || Number(form.amount) <= 0 || !form.note.trim()) {
      return
    }

    onSubmit(
      {
        date: form.date,
        amount: Number(form.amount),
        category: form.category,
        type: form.type,
        note: form.note.trim(),
      },
      editingTransaction?.id,
    )

    if (!editingTransaction) {
      setForm(toFormState(null, categories[0]))
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:grid-cols-5"
    >
      <input
        type="date"
        value={form.date}
        onChange={(event) => setForm({ ...form, date: event.target.value })}
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-sky-200 focus:ring dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      />

      <input
        type="number"
        step="0.01"
        min="0"
        placeholder="Amount"
        value={form.amount}
        onChange={(event) => setForm({ ...form, amount: event.target.value })}
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-sky-200 focus:ring dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      />

      <select
        value={form.category}
        onChange={(event) =>
          setForm({ ...form, category: event.target.value as Category })
        }
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-sky-200 focus:ring dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      >
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <select
        value={form.type}
        onChange={(event) =>
          setForm({ ...form, type: event.target.value as TransactionType })
        }
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-sky-200 focus:ring dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <input
        type="text"
        placeholder="Note"
        value={form.note}
        onChange={(event) => setForm({ ...form, note: event.target.value })}
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-sky-200 focus:ring dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      />

      <div className="flex items-center gap-2 md:col-span-5">
        <button
          type="submit"
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
        >
          {editingTransaction ? 'Save Transaction' : 'Add Transaction'}
        </button>

        {editingTransaction ? (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  )
}
