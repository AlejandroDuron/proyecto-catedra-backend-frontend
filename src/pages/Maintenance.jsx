import { useState } from 'react'
import { useMaintenances, useCreateMaintenance, useDeleteMaintenance } from '../hooks/useMaintenance'
import Pagination from '../components/ui/Pagination'
import TableSkeleton from '../components/ui/TableSkeleton'
import ErrorState from '../components/ui/ErrorState'
import Modal from '../components/ui/Modal'

export default function Maintenance() {
  const [page, setPage] = useState(1)
  const [showCreate, setShowCreate] = useState(false)
  const { data, isLoading, isError } = useMaintenances({ page })
  const createMutation = useCreateMaintenance()
  const deleteMutation = useDeleteMaintenance()

  const maintenances = data?.data || []
  const meta = data?.meta || data || {}

  const [form, setForm] = useState({ vehicle_id: '', description: '', cost: '', date: '', next_maintenance_mileage: '' })

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await createMutation.mutateAsync({ ...form, vehicle_id: Number(form.vehicle_id), cost: Number(form.cost), next_maintenance_mileage: Number(form.next_maintenance_mileage) })
      setShowCreate(false)
      setForm({ vehicle_id: '', description: '', cost: '', date: '', next_maintenance_mileage: '' })
    } catch {}
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar este mantenimiento?')) {
      try { await deleteMutation.mutateAsync(id) } catch {}
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl">
          <span className="font-normal">Registro de </span>
          <span className="font-bold">Mantenimiento</span>
        </h1>
        <button onClick={() => setShowCreate(true)} className="bg-primary text-on-primary px-5 py-2.5 rounded-nav text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">add</span>
          Nuevo Mantenimiento
        </button>
      </div>

      {isLoading ? <TableSkeleton cols={6} rows={5} /> : isError ? <ErrorState message="No se pudieron cargar los mantenimientos" /> : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {['VEHÍCULO', 'DESCRIPCIÓN', 'FECHA', 'COSTO', 'PRÓX. KM', 'ACCIONES'].map(h => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {maintenances.map((m) => (
                  <tr key={m.id} className="border-b border-border last:border-0 hover:bg-surface-mid transition-colors group">
                    <td className="px-6 py-4 font-mono font-medium text-primary">{m.vehicle?.plate_number || `#${m.vehicle_id}`}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{m.description}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{m.date}</td>
                    <td className="px-6 py-4 text-sm font-mono text-primary">$ {Number(m.cost).toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                    <td className="px-6 py-4 text-sm font-mono text-text-secondary">{m.next_maintenance_mileage ? `${Number(m.next_maintenance_mileage).toLocaleString()} km` : '—'}</td>
                    <td className="px-6 py-4">
                      <button onClick={() => handleDelete(m.id)} className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full hover:bg-surface-high flex items-center justify-center">
                        <span className="material-symbols-outlined text-[20px] text-text-secondary">more_horiz</span>
                      </button>
                    </td>
                  </tr>
                ))}
                {maintenances.length === 0 && (
                  <tr><td colSpan={6} className="px-6 py-12 text-center text-text-secondary text-sm">No hay mantenimientos registrados</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 border-t border-border">
            <Pagination currentPage={meta.current_page || 1} lastPage={meta.last_page || 1} total={meta.total || maintenances.length} perPage={meta.per_page || 16} onPageChange={setPage} />
          </div>
        </div>
      )}

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Nuevo Mantenimiento">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Vehicle ID</label>
              <input type="number" value={form.vehicle_id} onChange={e => setForm({...form, vehicle_id: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Costo ($)</label>
              <input type="number" step="0.01" value={form.cost} onChange={e => setForm({...form, cost: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-primary mb-1">Descripción</label>
              <input type="text" value={form.description} onChange={e => setForm({...form, description: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Fecha</label>
              <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Próx. km mantenimiento</label>
              <input type="number" step="0.01" value={form.next_maintenance_mileage} onChange={e => setForm({...form, next_maintenance_mileage: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
          </div>
          {createMutation.isError && <div className="text-sm text-red bg-red-bg rounded-nav px-4 py-2">{createMutation.error?.response?.data?.message || 'Error al crear mantenimiento'}</div>}
          <button type="submit" disabled={createMutation.isPending} className="w-full bg-primary text-on-primary rounded-nav py-2.5 font-semibold text-sm hover:opacity-90 disabled:opacity-50">
            {createMutation.isPending ? 'Registrando...' : 'Registrar Mantenimiento'}
          </button>
        </form>
      </Modal>
    </div>
  )
}
