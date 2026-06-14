export default function Pagination({ currentPage, lastPage, total, perPage, onPageChange }) {
  if (lastPage <= 1) return null

  const pages = []
  const maxVisible = 5
  let start = Math.max(1, currentPage - Math.floor(maxVisible / 2))
  let end = Math.min(lastPage, start + maxVisible - 1)
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  const from = (currentPage - 1) * perPage + 1
  const to = Math.min(currentPage * perPage, total)

  return (
    <div className="flex items-center justify-between mt-4">
      <span className="text-sm text-text-secondary">
        Mostrando {from} de {total} registros
      </span>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-sm text-text-secondary disabled:opacity-30 disabled:cursor-not-allowed hover:bg-surface-high transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">chevron_left</span>
        </button>
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-8 h-8 rounded-full border flex items-center justify-center text-sm transition-colors ${
              page === currentPage
                ? 'bg-primary text-on-primary border-primary'
                : 'border-border text-text-secondary hover:bg-surface-high'
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= lastPage}
          className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-sm text-text-secondary disabled:opacity-30 disabled:cursor-not-allowed hover:bg-surface-high transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        </button>
      </div>
    </div>
  )
}
