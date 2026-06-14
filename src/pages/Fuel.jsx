import { useState } from 'react'
import { useFuelSupplies, useCreateFuelSupply, useDeleteFuelSupply } from '../hooks/useFuel'
import StatusBadge from '../components/ui/StatusBadge'
import TableSkeleton from '../components/ui/TableSkeleton'
import ErrorState from '../components/ui/ErrorState'
import Modal from '../components/ui/Modal'

export default function Fuel() {
  const [showCreate, setShowCreate] = useState(false)
  const { data, isLoading, isError } = useFuelSupplies()
  const createMutation = useCreateFuelSupply()
  const deleteMutation = useDeleteFuelSupply()

  const supplies = data?.data || data || []

  const [form, setForm] = useState({ vehicle_id: '', route_id: '', amount_gallons: '', price_per_gallon: '4.60' })

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await createMutation.mutateAsync({ ...form, vehicle_id: Number(form.vehicle_id), route_id: Number(form.route_id), amount_gallons: Number(form.amount_gallons), price_per_gallon: Number(form.price_per_gallon) })
      setShowCreate(false)
      setForm({ vehicle_id: '', route_id: '', amount_gallons: '', price_per_gallon: '4.60' })
    } catch {}
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar esta orden?')) {
      try { await deleteMutation.mutateAsync(id) } catch {}
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl">
          <span className="font-normal">Órdenes de </span>
          <span className="font-bold">Combustible</span>
        </h1>
        <button onClick={() => setShowCreate(true)} className="bg-primary text-on-primary px-5 py-2.5 rounded-nav text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">add</span>
          Nueva Orden
        </button>
      </div>

      {isLoading ? <TableSkeleton cols={7} rows={5} /> : isError ? <ErrorState message="No se pudieron cargar las órdenes de combustible" /> : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {['VEHÍCULO', 'RUTA', 'GALONES', 'PRECIO/GAL', 'COSTO TOTAL', 'FECHA', 'ESTADO', 'ACCIONES'].map(h => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(Array.isArray(supplies) ? supplies : []).map((s) => (
                  <tr key={s.id} className="border-b border-border last:border-0 hover:bg-surface-mid transition-colors group">
                    <td className="px-6 py-4 text-sm font-mono font-medium text-primary">{s.vehicle?.plate_number || `#${s.vehicle_id}`}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{s.route ? `${s.route.origin} → ${s.route.destination}` : `#${s.route_id}`}</td>
                    <td className="px-6 py-4 text-sm font-mono text-primary">{s.amount_gallons}</td>
                    <td className="px-6 py-4 text-sm font-mono text-text-secondary">$ {s.price_per_gallon}</td>
                    <td className="px-6 py-4 text-sm font-mono text-primary">$ {Number(s.total_cost).toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{s.date}</td>
                    <td className="px-6 py-4"><StatusBadge status={s.status} /></td>
                    <td className="px-6 py-4">
                      <button onClick={() => handleDelete(s.id)} className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full hover:bg-surface-high flex items-center justify-center">
                        <span className="material-symbols-outlined text-[20px] text-text-secondary">more_horiz</span>
                      </button>
                    </td>
                  </tr>
                ))}
                {(!Array.isArray(supplies) || supplies.length === 0) && (
                  <tr><td colSpan={8} className="px-6 py-12 text-center text-text-secondary text-sm">No hay órdenes de combustible</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Nueva Orden de Combustible">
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
              <label className="block text-sm font-medium text-primary mb-1">Galones</label>
              <input type="number" step="0.01" value={form.amount_gallons} onChange={e => setForm({...form, amount_gallons: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Precio/Galón</label>
              <input type="number" step="0.01" value={form.price_per_gallon} onChange={e => setForm({...form, price_per_gallon: e.target.value})} className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
          </div>
          {createMutation.isError && <div className="text-sm text-red bg-red-bg rounded-nav px-4 py-2">{createMutation.error?.response?.data?.message || 'Error al crear orden'}</div>}
          <button type="submit" disabled={createMutation.isPending} className="w-full bg-primary text-on-primary rounded-nav py-2.5 font-semibold text-sm hover:opacity-90 disabled:opacity-50">
            {createMutation.isPending ? 'Creando...' : 'Crear Orden'}
          </button>
        </form>
      </Modal>
    </div>
  )
}
