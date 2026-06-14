import { useVehicles } from '../hooks/useVehicles'
import { useMaintenances } from '../hooks/useMaintenance'
import KpiCard from '../components/ui/KpiCard'
import TableSkeleton from '../components/ui/TableSkeleton'
import ErrorState from '../components/ui/ErrorState'
import { useNavigate } from 'react-router-dom'

// Mock sparkline data — in production this would come from a trends API
const sparkAvailable = [30, 35, 32, 38, 40, 42, 42]
const sparkEnRoute   = [10, 12, 14, 16, 18, 15, 18]
const sparkMaint     = [5, 4, 6, 5, 7, 5, 5]
const sparkPending   = [2, 3, 2, 4, 3, 3, 3]

export default function Dashboard() {
  const navigate = useNavigate()
  // Fetch all vehicles (first page) to compute KPI counts
  const { data: vehiclesData, isLoading: vLoading, isError: vError } = useVehicles()
  // Fetch recent maintenances
  const { data: maintData, isLoading: mLoading, isError: mError } = useMaintenances()

  // Compute KPI counts from vehicles
  const vehicles = vehiclesData?.data || []
  const available = vehicles.filter(v => v.status === 'disponible' || v.status?.value === 'disponible').length
  const enRoute   = vehicles.filter(v => v.status === 'en_ruta' || v.status?.value === 'en_ruta').length
  const maint     = vehicles.filter(v => v.status === 'mantenimiento' || v.status?.value === 'mantenimiento').length

  // Count pending fuel supplies from vehicles in maintenance or other heuristic
  const pending = vehicles.length - available - enRoute - maint

  // Recent maintenances (limited to 5)
  const maintenances = (maintData?.data || []).slice(0, 5)

  return (
    <div>
      {/* Page title */}
      <h1 className="text-2xl mb-6">
        <span className="font-normal">Dashboard </span>
        <span className="font-bold">operativo</span>
      </h1>

      {/* KPI Bento Grid */}
      {vLoading ? (
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-surface-card rounded-xl p-6 h-52 animate-pulse">
              <div className="w-10 h-10 bg-surface-high rounded-full mb-12" />
              <div className="h-4 bg-surface-high rounded w-24 mb-3" />
              <div className="h-12 bg-surface-high rounded w-16" />
            </div>
          ))}
        </div>
      ) : vError ? (
        <ErrorState message="No se pudieron cargar los datos del dashboard" />
      ) : (
        <div className="grid grid-cols-3 gap-4 mb-8">
          {/* Col 1 — Disponibles */}
          <KpiCard
            title="Disponibles"
            value={available}
            icon="directions_car"
            sparklineData={sparkAvailable}
            sparklineColor="#5DBF8A"
            delta={5.2}
            deltaLabel="vs last month"
          />

          {/* Col 2 — En Ruta */}
          <KpiCard
            title="En Ruta"
            value={enRoute}
            icon="route"
            sparklineData={sparkEnRoute}
            sparklineColor="#4B6EF5"
            delta={0.4}
            deltaLabel="vs last month"
          />

          {/* Col 3 — Stacked small cards */}
          <div className="flex flex-col gap-4">
            <KpiCard
              title="En Mantenimiento"
              value={maint}
              icon="build"
              sparklineData={sparkMaint}
              sparklineColor="#FBBF24"
              size="small"
            />
            <KpiCard
              title="Abast. Pendiente"
              value={pending >= 0 ? pending : 0}
              icon="local_gas_station"
              sparklineData={sparkPending}
              sparklineColor="#F07070"
              size="small"
            />
          </div>
        </div>
      )}

      {/* Recent Maintenances */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-lg font-semibold text-primary">Últimos Mantenimientos</h2>
          <button
            onClick={() => navigate('/maintenance')}
            className="text-sm text-text-secondary hover:text-primary transition-colors flex items-center gap-1"
          >
            Ver todos
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>

        {mLoading ? (
          <TableSkeleton cols={4} rows={5} />
        ) : mError ? (
          <div className="p-6">
            <ErrorState message="No se pudieron cargar los mantenimientos" />
          </div>
        ) : maintenances.length === 0 ? (
          <div className="p-12 text-center text-text-secondary text-sm">
            No hay mantenimientos registrados
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Vehicle Plate</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Description</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-text-secondary uppercase tracking-wider">Cost</th>
              </tr>
            </thead>
            <tbody>
              {maintenances.map((m) => (
                <tr key={m.id} className="border-b border-border last:border-0 hover:bg-surface-mid transition-colors">
                  <td className="px-6 py-4 font-mono font-medium text-primary">
                    {m.vehicle?.plate_number || '—'}
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{m.description}</td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{m.date}</td>
                  <td className="px-6 py-4 text-sm font-mono text-right text-primary">
                    $ {Number(m.cost).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
