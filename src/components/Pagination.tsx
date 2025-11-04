interface Props {
  pagination: { pages: number; current_page: number }
  onPageChange: (page: number) => void
}

export default function Pagination({ pagination, onPageChange }: Props) {
  return (
    <div className="pagination">
      {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`pagination-btn ${page === pagination.current_page ? 'active' : ''}`}
        >
          {page}
        </button>
      ))}
    </div>
  )
}
