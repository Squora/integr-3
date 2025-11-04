import { useState, useEffect } from 'react'
import { gamesAPI } from '@/api/endpoints'
import GameCard from '@/components/GameCard'
import Pagination from '@/components/Pagination'
import { GameListItem, Pagination as PaginationType } from '@/types'

export default function Catalog() {
  const [games, setGames] = useState<GameListItem[]>([])
  const [pagination, setPagination] = useState<PaginationType<GameListItem>>({
    items: [],
    total: 0,
    pages: 1,
    current_page: 1,
    per_page: 10,
    has_next: false,
    has_prev: false,
  })
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  useEffect(() => {
    const fetchGames = async () => {
      setLoading(true)
      try {
        const res = await gamesAPI.getList({ page, per_page: 10 })
        setGames(res.data.games)
        setPagination(res.data.pagination)
      } finally {
        setLoading(false)
      }
    }
    fetchGames()
  }, [page])

  if (loading) return <div className="text-center p-10">Загрузка...</div>

  return (
    <div className="page-container">
      <div className="app-container">
        <h1 className="text-3xl font-bold mb-6 text-center">Каталог игр</h1>
        <div className="grid grid-cols-4">
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
        {pagination.pages > 1 && (
          <Pagination pagination={pagination} onPageChange={setPage} />
        )}
      </div>
    </div>
  )
}
