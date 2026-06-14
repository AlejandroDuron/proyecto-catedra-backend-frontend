import { NavLink, useNavigate } from 'react-router-dom'
import { useLogout } from '../../hooks/useAuth'

const navItems = [
  { to: '/',                icon: 'dataset',           label: 'Dashboard' },
  { to: '/vehicles',       icon: 'directions_car',     label: 'Vehículos' },
  { to: '/fleets',         icon: 'groups',             label: 'Flotas' },
  { to: '/drivers',        icon: 'person',             label: 'Conductores' },
  { to: '/routes',         icon: 'route',              label: 'Rutas' },
  { to: '/vehicle-routes', icon: 'alt_route',          label: 'Asignaciones' },
  { to: '/fuel',           icon: 'local_gas_station',  label: 'Combustible' },
  { to: '/maintenance',    icon: 'build',              label: 'Mantenimiento' },
]

function FleetControlLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="16" fill="#1A1A1A"/>
      <path d="M16 2V16H30C30 8.26801 23.732 2 16 2Z" fill="#E8E8E8"/>
      <path d="M16 30V16H2C2 23.732 8.26801 30 16 30Z" fill="#E8E8E8"/>
      <line x1="16" y1="2" x2="16" y2="30" stroke="#1A1A1A" strokeWidth="1.5"/>
      <line x1="2" y1="16" x2="30" y2="16" stroke="#1A1A1A" strokeWidth="1.5"/>
    </svg>
  )
}

export default function Sidebar() {
  const navigate = useNavigate()
  const logoutMutation = useLogout()

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync()
    } catch {
      // Clear local storage even if API call fails
      localStorage.removeItem('fc_token')
      localStorage.removeItem('fc_user')
    }
    navigate('/login')
  }

  return (
    <aside className="fixed top-0 left-0 h-screen w-sidebar bg-sidebar-bg flex flex-col z-50">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6">
        <FleetControlLogo />
        <span className="text-lg font-bold text-primary tracking-tight">FleetControl</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-nav text-sm transition-all duration-150 ${
                isActive
                  ? 'bg-white shadow-nav font-semibold text-primary'
                  : 'text-text-secondary hover:bg-white/50'
              }`
            }
          >
            <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className="px-4 pb-6 space-y-1">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 px-4 py-2.5 rounded-nav text-sm text-text-secondary hover:bg-white/50 transition-all duration-150"
        >
          <span className="material-symbols-outlined text-[20px]">settings</span>
          Settings
        </NavLink>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-2.5 rounded-nav text-sm text-text-secondary hover:bg-white/50 transition-all duration-150 w-full text-left"
        >
          <span className="material-symbols-outlined text-[20px]">logout</span>
          Logout
        </button>
      </div>
    </aside>
  )
}
