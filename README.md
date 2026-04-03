# Finance Dashboard (Frontend Only)

A simple, responsive finance dashboard built with React, TypeScript, Vite, Tailwind CSS, and Recharts.

## Assignment Coverage

This project implements the required MVP features:

- Dashboard overview with **Total Balance**, **Income**, **Expenses** cards
- Charts:
  - Line chart for money over time
  - Pie chart for spending by category
- Transactions section with:
  - Search
  - Type/category filters
  - Sorting by date/amount
- Role-based UI simulation:
  - **Viewer**: read-only
  - **Admin**: add/edit transactions
- Insights section:
  - Highest spending category
  - Monthly comparison
  - Simple observation text
- State management using React state/hooks only
- Graceful empty states for tables/charts/insights
- Responsive layout for mobile and desktop

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS
- Recharts

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Project Structure

- `src/App.tsx` — top-level state and layout
- `src/components/*` — UI sections (cards, charts, table, role switcher, form, insights)
- `src/data/mockTransactions.ts` — local mock data
- `src/types/finance.ts` — domain types
- `src/utils/finance.ts` — summary/filter/sort/chart helpers
- `src/utils/insights.ts` — insight generation logic

## Notes

- No backend/database/server is used.
- All data is managed in frontend state.
