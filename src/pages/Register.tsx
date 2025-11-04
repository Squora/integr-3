import { useForm } from 'react-hook-form'
import { authAPI } from '@/api/endpoints'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

interface FormData {
  username: string
  email: string
  password: string
}

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>()
  const navigate = useNavigate()

  const onSubmit = async (data: FormData) => {
    try {
      await authAPI.register(data.username, data.email, data.password)
      toast.success('Регистрация успешна! Теперь войдите.')
      navigate('/login')
    } catch (err) {
    }
  }

  return (
    <div className="page-container">
      <div className="app-container">
        <div className="form-container">
          <h1 className="text-3xl font-bold text-center mb-6">Регистрация</h1>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-group">
              <label className="form-label">Логин</label>
              <input
                {...register('username', { required: 'Обязательное поле' })}
                className="form-input"
                autoComplete="username"
              />
              {errors.username && (
                <p className="form-error">{errors.username.message}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                {...register('email', {
                  required: 'Обязательное поле',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Некорректный email',
                  },
                })}
                type="email"
                className="form-input"
                autoComplete="email"
              />
              {errors.email && (
                <p className="form-error">{errors.email.message}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Пароль</label>
              <input
                {...register('password', {
                  required: 'Обязательное поле',
                  minLength: { value: 6, message: 'Минимум 6 символов' },
                })}
                type="password"
                className="form-input"
                autoComplete="new-password"
              />
              {errors.password && (
                <p className="form-error">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-success w-full"
            >
              Зарегистрироваться
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
