import { useState } from 'react'
import { useFleets, useCreateFleet, useDeleteFleet } from '../hooks/useFleets'
import TableSkeleton from '../components/ui/TableSkeleton'
import ErrorState from '../components/ui/ErrorState'
import Modal from '../components/ui/Modal'

export default function Fleets() {
  const [showCreate, setShowCreate] = useState(false)
  const { data, isLoading, isError } = useFleets()
  const createMutation = useCreateFleet()
  const deleteMutation = useDeleteFleet()

  const fleets = data?.data || []

  const [form, setForm] = useState({ name: '', type: 'liviana', description: '' })

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await createMutation.mutateAsync(form)
      setShowCreate(false)
      setForm({ name: '', type: 'liviana', description: '' })
    } catch {}
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar esta flota?')) {
      try { await deleteMutation.mutateAsync(id) } catch {}
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl">
          <span className="font-normal">Gestión de </span>
          <span className="font-bold">Flotas</span>
        </h1>
        <button onClick={() => setShowCreate(true)} className="bg-primary text-on-primary px-5 py-2.5 rounded-nav text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">add</span>
          Nueva Flota
        </button>
      </div>

      {isLoading ? <TableSkeleton cols={5} rows={5} /> : isError ? <ErrorState message="No se pudieron cargar las flotas" /> : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {['NOMBRE', 'TIPO', 'DESCRIPCIÓN', 'VEHÍCULOS', 'ACCIONES'].map(h => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fleets.map((f) => (
                <tr key={f.id} className="border-b border-border last:border-0 hover:bg-surface-mid transition-colors group">
                  <td className="px-6 py-4 text-sm font-semibold text-primary">{f.name}</td>
                  <td className="px-6 py-4 text-sm text-text-secondary capitalize">{f.type_label || f.type}</td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{f.description || '—'}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-high text-sm font-semibold text-primary">
                      {f.vehicles_count ?? 0}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={() => handleDelete(f.id)} className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full hover:bg-surface-high flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px] text-text-secondary">more_horiz</span>
                    </button>
                  </td>
                </tr>
              ))}
              {fleets.length === 0 && (
                <tr><td colSpan={5} className="px-6 py-12 text-center text-text-secondary text-sm">No hay flotas registradas</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Nueva Flota">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-primary mb-1">Nombre</label>
            <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-1">Tipo</label>
            <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="w-full rounded-nav border-border px-3 py-2 text-sm">
              <option value="liviana">Liviana</option>
              <option value="pesada">Pesada</option>
              <option value="ligera">Ligera</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-1">Descripción</label>
            <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={3} className="w-full rounded-nav border-border px-3 py-2 text-sm" />
          </div>
          {createMutation.isError && <div className="text-sm text-red bg-red-bg rounded-nav px-4 py-2">{createMutation.error?.response?.data?.message || 'Error al crear flota'}</div>}
          <button type="submit" disabled={createMutation.isPending} className="w-full bg-primary text-on-primary rounded-nav py-2.5 font-semibold text-sm hover:opacity-90 disabled:opacity-50">
            {createMutation.isPending ? 'Creando...' : 'Crear Flota'}
          </button>
        </form>
      </Modal>
    </div>
  )
}
