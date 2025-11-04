import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import Catalog from '@/pages/Catalog'
import GameDetail from '@/pages/GameDetail'
import Profile from '@/pages/Profile'
import Orders from '@/pages/Orders'
import Navbar from '@/components/Navbar'
import { authStore } from '@/store/authStore'
import { useEffect } from 'react'

function App() {
  const { token } = authStore()

  useEffect(() => {
    if (token) {
    }
  }, [token])

  const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    return token ? <>{children}</> : <Navigate to="/login" replace />
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Catalog />} />
            <Route path="/games/:id" element={<GameDetail />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <Orders />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
