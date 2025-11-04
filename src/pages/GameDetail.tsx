import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { gamesAPI, reviewsAPI, ordersAPI } from '@/api/endpoints'
import { Review, GameDetail as GameDetailType } from '@/types'
import { authStore } from '@/store/authStore'
import toast from 'react-hot-toast'

export default function GameDetail() {
  const { id } = useParams()
  const { token } = authStore()
  const [game, setGame] = useState<GameDetailType | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [pagination, setPagination] = useState<any>(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [canReview, setCanReview] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const [gameRes, reviewsRes] = await Promise.all([
          gamesAPI.getById(Number(id)),
          reviewsAPI.getList(Number(id), page, 5)
        ])

        setGame(gameRes.data)
        setReviews(reviewsRes.data.reviews)
        setPagination(reviewsRes.data.pagination)

        if (token) {
          try {
            const ordersRes = await ordersAPI.getList(1, 100)
            const hasPurchased = ordersRes.data.orders.some((order: any) =>
              order.items.some((item: any) => item.game_id === Number(id))
            )
            setCanReview(hasPurchased)
          } catch (err) {
            console.log('Не удалось загрузить историю заказов')
          }
        }
      } catch (err) {
        toast.error('Не удалось загрузить данные игры')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id, page, token])

  const handleBuy = async () => {
    if (!token) {
      toast.error('Для покупки необходимо войти в систему')
      return
    }

    const idempotencyKey = crypto.randomUUID()
    try {
      await ordersAPI.create([{ game_id: Number(id), quantity: 1 }], idempotencyKey)
      toast.success('Игра куплена!')
      
      setCanReview(true)
      
    } catch (err) {
    }
  }

  if (loading) return <div className="text-center p-10">Загрузка...</div>
  
  if (!game) return <div className="text-center p-10">Игра не найдена</div>

  return (
    <div className="page-container">
      <div className="app-container">
        <div className="card">
          <div className="grid grid-cols-2 gap-8">
            <div>
              {game.image_url ? (
                <img 
                  src={game.image_url} 
                  alt={game.title} 
                  className="w-full h-96 object-cover rounded-lg shadow"
                />
              ) : (
                <div className="h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500 text-xl">Изображение отсутствует</span>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center">
              <h1 className="text-4xl font-bold mb-4">{game.title}</h1>
              <p className="text-secondary mb-6 leading-relaxed">
                {game.description || 'Описание отсутствует.'}
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-secondary">Цена:</span>
                  <span className="text-3xl font-bold text-success-color">${game.price}</span>
                </div>
                {game.original_price && game.original_price > game.price && (
                  <div className="flex justify-between">
                    <span className="text-secondary">Старая цена:</span>
                    <span className="text-lg text-gray-500 line-through">
                      ${game.original_price}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-secondary">Жанр:</span>
                  <span className="font-semibold">{game.genre}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Платформа:</span>
                  <span className="font-semibold">{game.platform}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Разработчик:</span>
                  <span className="font-semibold">{game.developer}</span>
                </div>
              </div>

              <button
                onClick={handleBuy}
                disabled={!game.is_available || !token}
                className={`btn ${
                  !game.is_available 
                    ? 'btn-outline cursor-not-allowed' 
                    : !token
                    ? 'btn-outline'
                    : 'btn-success'
                }`}
              >
                {!game.is_available 
                  ? 'Нет в наличии' 
                  : !token
                  ? 'Войдите для покупки'
                  : 'Купить сейчас'
                }
              </button>

              {canReview && (
                <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-green-700 text-sm font-medium">
                    ✓ Вы уже приобрели эту игру и можете оставить отзыв
                  </p>
                </div>
              )}

              {!token && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-blue-700 text-sm">
                    🔒 Войдите в систему, чтобы покупать игры и оставлять отзывы
                  </p>
                </div>
              )}
            </div>
          </div>

          {reviews.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6">Отзывы</h2>
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-semibold">{review.username}</span>
                      <div className="flex items-center">
                        <span className="text-yellow-500 mr-1">★</span>
                        <span>{review.rating}/5</span>
                        {review.is_verified && (
                          <span className="ml-2 text-green-500 text-sm">✓ Проверенный</span>
                        )}
                      </div>
                    </div>
                    {review.comment && (
                      <p className="text-gray-700">{review.comment}</p>
                    )}
                    <div className="text-sm text-gray-500 mt-2">
                      {new Date(review.created_at).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
