export default function ErrorState({ message = 'Ocurrió un error al cargar los datos.' }) {
  return (
    <div className="bg-white rounded-xl p-12 flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 rounded-full bg-red-bg flex items-center justify-center mb-4">
        <span className="material-symbols-outlined text-[32px] text-red">error</span>
      </div>
      <h3 className="text-lg font-semibold text-primary mb-2">Error</h3>
      <p className="text-sm text-text-secondary max-w-md">{message}</p>
    </div>
  )
}
