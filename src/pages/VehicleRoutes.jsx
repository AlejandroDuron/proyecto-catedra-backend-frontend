import { useState } from 'react'
import { useVehicleRoutes, useCreateVehicleRoute, useDeleteVehicleRoute } from '../hooks/useVehicleRoutes'
import StatusBadge from '../components/ui/StatusBadge'
import Pagination from '../components/ui/Pagination'
import TableSkeleton from '../components/ui/TableSkeleton'
import ErrorState from '../components/ui/ErrorState'
import Modal from '../components/ui/Modal'

export default function VehicleRoutes() {
  const [page, setPage] = useState(1)
  const [showCreate, setShowCreate] = useState(false)
  const { data, isLoading, isError } = useVehicleRoutes({ page })
  const createMutation = useCreateVehicleRoute()
  const deleteMutation = useDeleteVehicleRoute()

  const items = data?.data || []
  const meta = data?.meta || data || {}

  const [form, setForm] = useState({ vehicle_id: '', route_id: '', load_weight: '', departure_datetime: '', status: 'pendiente' })

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await createMutation.mutateAsync({ ...form, vehicle_id: Number(form.vehicle_id), route_id: Number(form.route_id), load_weight: Number(form.load_weight) })
      setShowCreate(false)
      setForm({ vehicle_id: '', route_id: '', load_weight: '', departure_datetime: '', status: 'pendiente' })
    } catch {}
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar esta asignación?')) {
      try { await deleteMutation.mutateAsync(id) } catch {}
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl">
          <span className="font-normal">Asignación de </span>
          <span className="font-bold">Rutas</span>
        </h1>
        <button onClick={() => setShowCreate(true)} className="bg-primary text-on-primary px-5 py-2.5 rounded-nav text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">add</span>
          Nueva Asignación
        </button>
      </div>

      {isLoading ? <TableSkeleton cols={8} rows={5} /> : isError ? <ErrorState message="No se pudieron cargar las asignaciones" /> : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {['VEHÍCULO', 'RUTA', 'CARGA (KG)', 'COMB. EST.', 'SALIDA', 'LLEGADA EST.', 'ESTADO', 'ACCIONES'].map(h => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((vr) => (
                  <tr key={vr.id} className="border-b border-border last:border-0 hover:bg-surface-mid transition-colors group">
                    <td className="px-6 py-4 text-sm font-mono font-medium text-primary">{vr.vehicle?.plate_number || `#${vr.vehicle_id}`}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{vr.route ? `${vr.route.origin} → ${vr.route.destination}` : `#${vr.route_id}`}</td>
                    <td className="px-6 py-4 text-sm font-mono text-primary">{Number(vr.load_weight).toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm font-mono text-text-secondary">{vr.estimated_fuel} gal</td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{vr.departure_datetime}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{vr.estimated_arrival_datetime}</td>
                    <td className="px-6 py-4"><StatusBadge status={vr.status} /></td>
                    <td className="px-6 py-4">
                      <button onClick={() => handleDelete(vr.id)} className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full hover:bg-surface-high flex items-center justify-center">
                        <span className="material-symbols-outlined text-[20px] text-text-secondary">more_horiz</span>
                      </button>
                    </td>
                  </tr>
                ))}
                {items.length === 0 && (
                  <tr><td colSpan={8} className="px-6 py-12 text-center text-text-secondary text-sm">No hay asignaciones registradas</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 border-t border-border">
            <Pagination currentPage={meta.current_page || 1} lastPage={meta.last_page || 1} total={meta.total || items.length} perPage={meta.per_page || 16} onPageChange={setPage} />
          </div>
        </div>
      )}

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Nueva Asignación de Ruta">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Vehicle ID</label>
              <input type="number" value={form.vehicle_id} onChange={e => setForm({...form, vehicle_id: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Route ID</label>
              <input type="number" value={form.route_id} onChange={e => setForm({...form, route_id: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Carga (kg)</label>
              <input type="number" step="0.01" value={form.load_weight} onChange={e => setForm({...form, load_weight: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Fecha Salida</label>
              <input type="datetime-local" value={form.departure_datetime} onChange={e => setForm({...form, departure_datetime: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
          </div>
          <p className="text-xs text-text-muted">El combustible estimado y hora de llegada se calculan automáticamente.</p>
          {createMutation.isError && <div className="text-sm text-red bg-red-bg rounded-nav px-4 py-2">{createMutation.error?.response?.data?.message || 'Error al crear asignación'}</div>}
          <button type="submit" disabled={createMutation.isPending} className="w-full bg-primary text-on-primary rounded-nav py-2.5 font-semibold text-sm hover:opacity-90 disabled:opacity-50">
            {createMutation.isPending ? 'Creando...' : 'Crear Asignación'}
          </button>
        </form>
      </Modal>
    </div>
  )
}
