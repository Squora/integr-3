import { useForm } from 'react-hook-form'
import { authAPI } from '@/api/endpoints'
import { authStore } from '@/store/authStore'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

interface FormData {
  username: string
  password: string
}

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>()
  const navigate = useNavigate()
  const { login } = authStore()

  const onSubmit = async (data: FormData) => {
    try {
      const res = await authAPI.login(data.username, data.password)
      login(res.data.access_token, res.data.user)
      toast.success('Успешный вход!')
      navigate('/')
    } catch (err) {
    }
  }

  return (
    <div className="page-container">
      <div className="app-container">
        <div className="form-container">
          <h1 className="text-3xl font-bold text-center mb-6">Вход</h1>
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
              <label className="form-label">Пароль</label>
              <input
                {...register('password', { required: 'Обязательное поле' })}
                type="password"
                className="form-input"
                autoComplete="current-password"
              />
              {errors.password && (
                <p className="form-error">{errors.password.message}</p>
              )}
            </div>
            
            <button 
              type="submit" 
              className="btn btn-primary w-full"
            >
              Войти
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
