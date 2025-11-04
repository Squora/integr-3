import { useEffect, useState } from 'react'
import { userAPI } from '@/api/endpoints'
import { authStore } from '@/store/authStore'
import toast from 'react-hot-toast'

export default function Profile() {
  const { user } = authStore()
  const [amount, setAmount] = useState('')
  const [balance, setBalance] = useState(user?.balance || 0)

  const handleDeposit = async () => {
    const value = parseFloat(amount)
    if (isNaN(value) || value <= 0) {
      toast.error('Введите корректную сумму')
      return
    }

    const idempotencyKey = crypto.randomUUID()
    try {
      const res = await userAPI.deposit(value, idempotencyKey)
      setBalance(res.data.new_balance)
      toast.success('Баланс пополнен!')
      setAmount('')
    } catch (err) {
      // Ошибка обработана
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6">Профиль</h1>
      <div className="space-y-4">
        <p><strong>Логин:</strong> {user?.username}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Баланс:</strong> <span className="text-xl font-bold">${balance.toFixed(2)}</span></p>

        <div className="mt-6">
          <label className="block text-sm font-medium mb-2">Пополнить баланс</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="flex-1 px-3 py-2 border rounded-md"
              step="0.01"
            />
            <button
              onClick={handleDeposit}
              className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
            >
              Пополнить
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
