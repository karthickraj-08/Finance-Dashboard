import type { Role } from '../types/finance'

type RoleSwitcherProps = {
  role: Role
  onRoleChange: (role: Role) => void
}

export const RoleSwitcher = ({ role, onRoleChange }: RoleSwitcherProps) => {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
      Role
      <select
        value={role}
        onChange={(event) => onRoleChange(event.target.value as Role)}
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-sky-200 focus:ring dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      >
        <option value="viewer">Viewer (read-only)</option>
        <option value="admin">Admin (add/edit)</option>
      </select>
    </label>
  )
}
