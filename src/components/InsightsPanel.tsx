type InsightsPanelProps = {
  topCategory: string
  monthlyComparison: string
  note: string
}

export const InsightsPanel = ({
  topCategory,
  monthlyComparison,
  note,
}: InsightsPanelProps) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">Insights</h2>
      <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
        <li>• {topCategory}</li>
        <li>• {monthlyComparison}</li>
        <li>• {note}</li>
      </ul>
    </section>
  )
}
