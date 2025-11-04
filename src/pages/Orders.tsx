import { useEffect, useState } from 'react'
import { ordersAPI } from '@/api/endpoints'
import Pagination from '@/components/Pagination'

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([])
  const [pagination, setPagination] = useState<any>(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true)
      try {
        const res = await ordersAPI.getList(page, 10)
        setOrders(res.data.orders)
        setPagination(res.data.pagination)
      } catch (err) {
        // Ошибка обработана
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [page])

  if (loading) return <div className="text-center py-10">Загрузка...</div>

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Мои заказы</h1>
      {orders.length === 0 ? (
        <p className="text-gray-500">У вас нет заказов.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between mb-4">
                <h3 className="text-lg font-semibold">Заказ #{order.id}</h3>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                  {order.status}
                </span>
              </div>
              <p><strong>Сумма:</strong> ${order.total_amount}</p>
              <p><strong>Дата:</strong> {new Date(order.created_at).toLocaleDateString()}</p>
              <div className="mt-4">
                <strong>Игры:</strong>
                <ul className="mt-2 space-y-1">
                  {order.items.map((item: any, i: number) => (
                    <li key={i}>
                      {item.game_title} × {item.quantity} — ${item.price}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          {pagination?.pages > 1 && <Pagination pagination={pagination} onPageChange={setPage} />}
        </div>
      )}
    </div>
  )
}
