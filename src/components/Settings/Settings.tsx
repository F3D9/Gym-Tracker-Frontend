import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser, updateProfile, deleteAccount } from '../services/user.service'
import './Settings.css'

type User = {
  user_id: number
  name: string | null
  email: string | null
  isGuest: boolean
}

export default function Settings() {
  const navigate = useNavigate()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getCurrentUser()
      .then((data: User) => {
        setUser(data)
        setName(data.name ?? '')
        setEmail(data.email ?? '')
      })
      .catch(() => setError('No se pudo cargar el perfil'))
      .finally(() => setLoading(false))
  }, [])

  async function handleSaveProfile() {
    setSaving(true)
    setError(null)
    try {
      const updated = await updateProfile({ name, email })
      setUser(updated)
    } catch {
      setError('No se pudo guardar los cambios')
    } finally {
      setSaving(false)
    }
  }

  async function handleDeleteAccount() {
    const confirmed = window.confirm(
      'Esta acción es permanente. ¿Seguro que querés eliminar tu cuenta?'
    )
    if (!confirmed) return

    try {
      await deleteAccount()
      navigate('/login')
    } catch {
      setError('No se pudo eliminar la cuenta')
    }
  }

  if (loading) return <div className="settings">Cargando...</div>
  if (!user) return <div className="settings">No se pudo cargar el perfil.</div>

  return (
    <div className="settings">
      <div className="settings-header">
        <h1>Ajustes</h1>
      </div>

      <div className="settings-card">

        {/* Avatar y datos principales */}
        <div className="settings-profile">
          <div className="settings-avatar">
            {(user.name ?? 'I').charAt(0).toUpperCase()}
          </div>
          <div className="settings-profile-info">
            <h2 className="settings-name">{user.name ?? 'Invitado'}</h2>
            <span className="settings-email">{user.email ?? 'Sin email (cuenta de invitado)'}</span>
          </div>
        </div>

        <div className="settings-divider" />

        {/* Formulario */}
        <div className="settings-section">
          <h3 className="settings-section-title">Información personal</h3>

          {user.isGuest ? (
            <p className="settings-danger-text">
              Estás usando una cuenta de invitado. Registrate para editar tu perfil y no perder tus datos.
            </p>
          ) : (
            <>
              <div className="settings-fields">
                <div className="form-group">
                  <label>Nombre</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              {error && <p className="settings-danger-text">{error}</p>}
              <button className="btn-save" onClick={handleSaveProfile} disabled={saving}>
                {saving ? 'Guardando...' : 'Guardar cambios'}
              </button>
            </>
          )}
        </div>

        <div className="settings-divider" />

        {/* Zona de peligro */}
        <div className="settings-section settings-danger-zone">
          <h3 className="settings-section-title danger">Zona de peligro</h3>
          <p className="settings-danger-text">Una vez que eliminés tu cuenta, todos tus datos serán borrados permanentemente.</p>
          <button className="btn-danger" onClick={handleDeleteAccount}>Eliminar cuenta</button>
        </div>

      </div>
    </div>
  )
}