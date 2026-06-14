import { useState } from 'react'
import { useRoutes, useCreateRoute, useDeleteRoute } from '../hooks/useRoutes'
import Pagination from '../components/ui/Pagination'
import TableSkeleton from '../components/ui/TableSkeleton'
import ErrorState from '../components/ui/ErrorState'
import Modal from '../components/ui/Modal'

export default function Routes() {
  const [page, setPage] = useState(1)
  const [showCreate, setShowCreate] = useState(false)
  const { data, isLoading, isError } = useRoutes({ page })
  const createMutation = useCreateRoute()
  const deleteMutation = useDeleteRoute()

  const routes = data?.data || []
  const meta = data?.meta || data || {}

  const [form, setForm] = useState({ origin: '', destination: '' })

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await createMutation.mutateAsync(form)
      setShowCreate(false)
      setForm({ origin: '', destination: '' })
    } catch {}
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar esta ruta?')) {
      try { await deleteMutation.mutateAsync(id) } catch {}
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl">
          <span className="font-normal">Gestión de </span>
          <span className="font-bold">Rutas</span>
        </h1>
        <button onClick={() => setShowCreate(true)} className="bg-primary text-on-primary px-5 py-2.5 rounded-nav text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">add</span>
          Nueva Ruta
        </button>
      </div>

      {isLoading ? <TableSkeleton cols={5} rows={5} /> : isError ? <ErrorState message="No se pudieron cargar las rutas" /> : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {['ORIGEN', 'DESTINO', 'DISTANCIA (KM)', 'TIEMPO ESTIMADO', 'ACCIONES'].map(h => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {routes.map((r) => (
                <tr key={r.id} className="border-b border-border last:border-0 hover:bg-surface-mid transition-colors group">
                  <td className="px-6 py-4 text-sm font-medium text-primary">{r.origin}</td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{r.destination}</td>
                  <td className="px-6 py-4 text-sm font-mono text-primary">{r.distance_km} km</td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{r.estimated_time}</td>
                  <td className="px-6 py-4">
                    <button onClick={() => handleDelete(r.id)} className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full hover:bg-surface-high flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px] text-text-secondary">more_horiz</span>
                    </button>
                  </td>
                </tr>
              ))}
              {routes.length === 0 && (
                <tr><td colSpan={5} className="px-6 py-12 text-center text-text-secondary text-sm">No hay rutas registradas</td></tr>
              )}
            </tbody>
          </table>
          <div className="px-6 py-4 border-t border-border">
            <Pagination currentPage={meta.current_page || 1} lastPage={meta.last_page || 1} total={meta.total || routes.length} perPage={meta.per_page || 16} onPageChange={setPage} />
          </div>
        </div>
      )}

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Nueva Ruta">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-primary mb-1">Origen</label>
            <input type="text" value={form.origin} onChange={e => setForm({...form, origin: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" placeholder="San Salvador" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-1">Destino</label>
            <input type="text" value={form.destination} onChange={e => setForm({...form, destination: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" placeholder="Santa Ana" />
          </div>
          <p className="text-xs text-text-muted">La distancia y tiempo estimado se calculan automáticamente.</p>
          {createMutation.isError && <div className="text-sm text-red bg-red-bg rounded-nav px-4 py-2">{createMutation.error?.response?.data?.message || 'Error al crear ruta'}</div>}
          <button type="submit" disabled={createMutation.isPending} className="w-full bg-primary text-on-primary rounded-nav py-2.5 font-semibold text-sm hover:opacity-90 disabled:opacity-50">
            {createMutation.isPending ? 'Creando...' : 'Crear Ruta'}
          </button>
        </form>
      </Modal>
    </div>
  )
}
