import { getUser } from '../../api/auth'

export default function TopBar() {
  const user = getUser()

  return (
    <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-full shadow-card">
      <button className="flex items-center justify-center" id="topbar-search">
        <span className="material-symbols-outlined text-[20px] text-text-secondary">search</span>
      </button>
      <div className="w-px h-4 bg-border" />
      <div className="flex items-center gap-2 text-sm font-medium cursor-pointer text-primary">
        Today
        <span className="material-symbols-outlined text-[16px]">expand_more</span>
      </div>
      <div className="w-px h-4 bg-border" />
      <div className="w-8 h-8 rounded-full bg-surface-high overflow-hidden flex items-center justify-center" id="topbar-avatar">
        <span className="material-symbols-outlined text-[18px] text-text-secondary">person</span>
      </div>
    </div>
  )
}
