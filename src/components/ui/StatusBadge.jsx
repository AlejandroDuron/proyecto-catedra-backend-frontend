const statusConfig = {
  disponible:    { bg: 'bg-status-available-bg', text: 'text-status-available-text', label: 'Disponible' },
  en_ruta:       { bg: 'bg-status-route-bg',     text: 'text-status-route-text',     label: 'En Ruta' },
  mantenimiento: { bg: 'bg-status-maint-bg',     text: 'text-status-maint-text',     label: 'Mantenimiento' },
  pendiente:     { bg: 'bg-status-pending-bg',    text: 'text-status-pending-text',   label: 'Pendiente' },
  aprobada:      { bg: 'bg-status-available-bg',  text: 'text-status-available-text', label: 'Aprobada' },
  en_progreso:   { bg: 'bg-status-route-bg',      text: 'text-status-route-text',     label: 'En Progreso' },
  finalizada:    { bg: 'bg-status-available-bg',  text: 'text-status-available-text', label: 'Finalizada' },
  cancelada:     { bg: 'bg-status-maint-bg',      text: 'text-status-maint-text',     label: 'Cancelada' },
  completado:    { bg: 'bg-status-available-bg',  text: 'text-status-available-text', label: 'Completado' },
}

export default function StatusBadge({ status }) {
  const config = statusConfig[status] ?? statusConfig.pendiente
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${config.bg} ${config.text}`}>
      {config.label}
    </span>
  )
}
