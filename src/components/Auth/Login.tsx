import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login, loginGuest } from '../services/auth.service'
import './Register.css'
import { useAuth } from '../services/authcontext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { setIsLoggedIn } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await login(email, password)
      setIsLoggedIn(true)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.message)
    }
  }

  const handleGuest = async () => {
    try {
      await loginGuest()
      setIsLoggedIn(true)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.message)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>GYMTRACKER</h1>
          <p>Iniciá sesión</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="tu@email.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Contraseña</label>
            <div className="input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Tu contraseña"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button type="button" className="toggle-password" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>
          {error && <span className="auth-error">{error}</span>}
          <button type="submit" className="btn-submit">Iniciar sesión</button>
        </form>
        <p className="auth-footer">
          ¿No tenés cuenta? <a href="/register">Registrate</a>
        </p>
        <p className="auth-footer">
          <button onClick={handleGuest} >Iniciar Sesion como Invitado</button>
        </p>
      </div>
    </div>
  )
}