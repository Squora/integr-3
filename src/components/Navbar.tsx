import { Link, useNavigate } from 'react-router-dom'
import { authStore } from '@/store/authStore'

export default function Navbar() {
  const { user, logout } = authStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="app-container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            GameStore
          </Link>
          <ul className="navbar-nav">
            <li>
              <Link to="/" className="nav-link">
                Каталог
              </Link>
            </li>
            {user ? (
              <>
                <li>
                  <Link to="/profile" className="nav-link">
                    {user.username} (${user.balance.toFixed(2)})
                  </Link>
                </li>
                <li>
                  <Link to="/orders" className="nav-link">
                    Заказы
                  </Link>
                </li>
                <li>
                  <button onClick={handleLogout} className="nav-link">
                    Выйти
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login" className="nav-link">
                    Войти
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="nav-link">
                    Регистрация
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}
