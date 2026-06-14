import { useState } from 'react'
import { useVehicles, useCreateVehicle, useDeleteVehicle } from '../hooks/useVehicles'
import StatusBadge from '../components/ui/StatusBadge'
import FuelBar from '../components/ui/FuelBar'
import Pagination from '../components/ui/Pagination'
import TableSkeleton from '../components/ui/TableSkeleton'
import ErrorState from '../components/ui/ErrorState'
import Modal from '../components/ui/Modal'

export default function Vehicles() {
  const [page, setPage] = useState(1)
  const [showCreate, setShowCreate] = useState(false)
  const { data, isLoading, isError } = useVehicles({ page })
  const createMutation = useCreateVehicle()
  const deleteMutation = useDeleteVehicle()

  const vehicles = data?.data || []
  const meta = data?.meta || data || {}

  const [form, setForm] = useState({
    plate_number: '', model: '', brand: '', year: new Date().getFullYear(),
    type: 'sedan', capacity_weight_kg: '', current_mileage: '',
    fuel_percentage: 100, tank_capacity_gallons: '', fuel_consumption_per_km: '', status: 'disponible'
  })

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await createMutation.mutateAsync(form)
      setShowCreate(false)
      setForm({ plate_number: '', model: '', brand: '', year: new Date().getFullYear(), type: 'sedan', capacity_weight_kg: '', current_mileage: '', fuel_percentage: 100, tank_capacity_gallons: '', fuel_consumption_per_km: '', status: 'disponible' })
    } catch {}
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar este vehículo?')) {
      await deleteMutation.mutateAsync(id)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl">
          <span className="font-normal">Gestión de </span>
          <span className="font-bold">Vehículos</span>
        </h1>
        <button
          onClick={() => setShowCreate(true)}
          className="bg-primary text-on-primary px-5 py-2.5 rounded-nav text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Nuevo Vehículo
        </button>
      </div>

      {isLoading ? (
        <TableSkeleton cols={9} rows={5} />
      ) : isError ? (
        <ErrorState message="No se pudieron cargar los vehículos" />
      ) : (
        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {['PLACA', 'MARCA/MODELO', 'AÑO', 'TIPO', 'ESTADO', 'COMBUSTIBLE', 'CAPACIDAD', 'KILOMETRAJE', 'ACCIONES'].map(h => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v) => (
                  <tr key={v.id} className="border-b border-border last:border-0 hover:bg-surface-mid transition-colors group">
                    <td className="px-6 py-4 font-mono font-medium text-lg text-primary">{v.plate_number}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{v.brand} {v.model}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{v.year}</td>
                    <td className="px-6 py-4 text-sm text-text-secondary capitalize">{typeof v.type === 'object' ? v.type?.value : v.type}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={typeof v.status === 'object' ? v.status?.value : v.status} />
                    </td>
                    <td className="px-6 py-4">
                      <FuelBar percentage={v.fuel_percentage} />
                    </td>
                    <td className="px-6 py-4 text-sm text-text-secondary">{Number(v.capacity_weight_kg).toLocaleString()} kg</td>
                    <td className="px-6 py-4 text-sm font-mono text-text-secondary">{Number(v.current_mileage).toLocaleString()} km</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDelete(v.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full hover:bg-surface-high flex items-center justify-center"
                      >
                        <span className="material-symbols-outlined text-[20px] text-text-secondary">more_horiz</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 border-t border-border">
            <Pagination
              currentPage={meta.current_page || 1}
              lastPage={meta.last_page || 1}
              total={meta.total || vehicles.length}
              perPage={meta.per_page || 16}
              onPageChange={setPage}
            />
          </div>
        </div>
      )}

      {/* Create Modal */}
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Nuevo Vehículo">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Placa</label>
              <input type="text" value={form.plate_number} onChange={e => setForm({...form, plate_number: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Marca</label>
              <input type="text" value={form.brand} onChange={e => setForm({...form, brand: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Modelo</label>
              <input type="text" value={form.model} onChange={e => setForm({...form, model: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Año</label>
              <input type="number" value={form.year} onChange={e => setForm({...form, year: Number(e.target.value)})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Tipo</label>
              <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="w-full rounded-nav border-border px-3 py-2 text-sm">
                <option value="sedan">Sedán</option>
                <option value="pickup">Pickup</option>
                <option value="camion">Camión</option>
                <option value="rastra">Rastra</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Estado</label>
              <select value={form.status} onChange={e => setForm({...form, status: e.target.value})} className="w-full rounded-nav border-border px-3 py-2 text-sm">
                <option value="disponible">Disponible</option>
                <option value="mantenimiento">Mantenimiento</option>
                <option value="en_ruta">En Ruta</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Capacidad (kg)</label>
              <input type="number" step="0.01" value={form.capacity_weight_kg} onChange={e => setForm({...form, capacity_weight_kg: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Kilometraje</label>
              <input type="number" step="0.01" value={form.current_mileage} onChange={e => setForm({...form, current_mileage: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Combustible %</label>
              <input type="number" min="0" max="100" value={form.fuel_percentage} onChange={e => setForm({...form, fuel_percentage: Number(e.target.value)})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-1">Tanque (gal)</label>
              <input type="number" step="0.01" value={form.tank_capacity_gallons} onChange={e => setForm({...form, tank_capacity_gallons: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-primary mb-1">Consumo por km</label>
              <input type="number" step="0.001" value={form.fuel_consumption_per_km} onChange={e => setForm({...form, fuel_consumption_per_km: e.target.value})} required className="w-full rounded-nav border-border px-3 py-2 text-sm" />
            </div>
          </div>
          {createMutation.isError && (
            <div className="text-sm text-red bg-red-bg rounded-nav px-4 py-2">
              {createMutation.error?.response?.data?.message || 'Error al crear vehículo'}
            </div>
          )}
          <button type="submit" disabled={createMutation.isPending} className="w-full bg-primary text-on-primary rounded-nav py-2.5 font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50">
            {createMutation.isPending ? 'Creando...' : 'Crear Vehículo'}
          </button>
        </form>
      </Modal>
    </div>
  )
}
