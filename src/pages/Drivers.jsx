import { useState } from 'react'
import { useDrivers, useCreateDriver, useDeleteDriver } from '../hooks/useDrivers'
import TableSkeleton from '../components/ui/TableSkeleton'
import ErrorState from '../components/ui/ErrorState'
import Modal from '../components/ui/Modal'

export default function Drivers() {
  const [showCreate, setShowCreate] = useState(false)
  const { data, isLoading, isError } = useDrivers()
  const createMutation = useCreateDriver()
  const deleteMutation = useDeleteDriver()

  const drivers = data?.data || []
  const today = new Date().toISOString().split('T')[0]

  const [form, setForm] = useState({ user_id: '', license_number: '', license_expiration: '' })

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await createMutation.mutateAsync({ ...form, user_id: Number(form.user_id) })
      setShowCreate(false)
      setForm({ user_id: '', license_number: '', license_expiration: '' })
    } catch {}
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar este conductor?')) {
      try { await deleteMutation.mutateAsync(id) } catch {}
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl">
          <span className="font-normal">Gestión de </span>
          <span className="font-bold">Conductores</span>
        </h1>
        <button onClick={() => setShowCreate(true)} className="bg-primary text-on-primary px-5 py-2.5 rounded-nav text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">add</span>
          Nuevo Conductor
        </button>
      </div>

      {isLoading ? <TableSkeleton cols={7} rows={5} /> : isError ? <ErrorState message="No se pudieron cargar los conductores" /> : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {['NOMBRE', 'EMAIL', 'DUI', 'LICENCIA', 'VENCIMIENTO', 'DISPONIBLE', 'VEHÍCULO', 'ACCIONES'].map(h => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {drivers.map((d) => {
                  const isExpired = d.license_expiration < today
                  return (
                    <tr key={d.id} className="border-b border-border last:border-0 hover:bg-surface-mid transition-colors group">
                      <td className="px-6 py-4 text-sm font-semibold text-primary">{d.user?.name}</td>
                      <td className="px-6 py-4 text-sm text-text-secondary">{d.user?.email}</td>
                      <td className="px-6 py-4 text-sm font-mono text-text-secondary">{d.user?.dui || '—'}</td>
                      <td className="px-6 py-4 text-sm font-mono text-primary">{d.license_number}</td>
                      <td className="px-6 py-4">
                        <span className={`text-sm font-medium ${isExpired ? 'text-red bg-red-bg px-2 py-1 rounded-full' : 'text-text-secondary'}`}>
                          {d.license_expiration}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${d.is_available ? 'bg-status-available-bg text-status-available-text' : 'bg-status-maint-bg text-status-maint-text'}`}>
                          {d.is_available ? 'Sí' : 'No'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-text-secondary">
                        {d.vehicle ? `${d.vehicle.plate_number} — ${d.vehicle.brand} ${d.vehicle.model}` : '—'}
                      </td>
                      <td className="px-6 py-4">
                        <button onClick={() => handleDelete(d.id)} className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full hover:bg-surface-high flex items-center justify-center">
                          <span className="material-symbols-outlined text-[20px] text-text-secondary">more_horiz</span>
                        </button>
                      </td>
                    </tr>
                  )
                })}
                {drivers.length === 0 && (
                  <tr><td colSpan={8} className="px-6 py-12 text-center text-text-secondary text-sm">No hay conductores registrados</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Nuevo Conductor">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-primary mb-1">User ID</label>
            <input type="number" value={form.user_id} onChange={e => setForm({...form, user_id: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-1">Número de Licencia</label>
            <input type="text" value={form.license_number} onChange={e => setForm({...form, license_number: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-1">Vencimiento Licencia</label>
            <input type="date" value={form.license_expiration} onChange={e => setForm({...form, license_expiration: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
          </div>
          {createMutation.isError && <div className="text-sm text-red bg-red-bg rounded-nav px-4 py-2">{createMutation.error?.response?.data?.message || 'Error al crear conductor'}</div>}
          <button type="submit" disabled={createMutation.isPending} className="w-full bg-primary text-on-primary rounded-nav py-2.5 font-semibold text-sm hover:opacity-90 disabled:opacity-50">
            {createMutation.isPending ? 'Creando...' : 'Crear Conductor'}
          </button>
        </form>
      </Modal>
    </div>
  )
}
