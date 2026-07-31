// src/pages/Settings.tsx
import './Settings.css'

const mockUser = {
  name: 'Federico Salgado',
  email: 'fede@test.com',
  joinedDate: 'Enero 2025',
  totalWorkouts: 48,
  totalWeight: 142300,
}

export default function Settings() {
  return (
    <div className="settings">
      <div className="settings-header">
        <h1>Ajustes</h1>
      </div>

      <div className="settings-card">

        {/* Avatar y datos principales */}
        <div className="settings-profile">
          <div className="settings-avatar">
            {mockUser.name.charAt(0)}
          </div>
          <div className="settings-profile-info">
            <h2 className="settings-name">{mockUser.name}</h2>
            <span className="settings-email">{mockUser.email}</span>
            <span className="settings-joined">Miembro desde {mockUser.joinedDate}</span>
          </div>
        </div>

        <div className="settings-divider" />

        {/* Stats */}
        <div className="settings-stats">
          <div className="settings-stat">
            <span className="stat-value">{mockUser.totalWorkouts}</span>
            <span className="stat-label">Entrenamientos</span>
          </div>
          <div className="settings-stat">
            <span className="stat-value">{(mockUser.totalWeight / 1000).toFixed(1)}t</span>
            <span className="stat-label">Peso total levantado</span>
          </div>
        </div>

        <div className="settings-divider" />

        {/* Formulario */}
        <div className="settings-section">
          <h3 className="settings-section-title">Información personal</h3>
          <div className="settings-fields">
            <div className="form-group">
              <label>Nombre</label>
              <input type="text" defaultValue={mockUser.name} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" defaultValue={mockUser.email} />
            </div>
          </div>
          <button className="btn-save">Guardar cambios</button>
        </div>

        <div className="settings-divider" />

        {/* Contraseña */}
        <div className="settings-section">
          <h3 className="settings-section-title">Contraseña</h3>
          <div className="settings-fields">
            <div className="form-group">
              <label>Contraseña actual</label>
              <input type="password" placeholder="••••••••" />
            </div>
            <div className="form-group">
              <label>Nueva contraseña</label>
              <input type="password" placeholder="••••••••" />
            </div>
          </div>
          <button className="btn-save">Cambiar contraseña</button>
        </div>

        <div className="settings-divider" />

        {/* Zona de peligro */}
        <div className="settings-section settings-danger-zone">
          <h3 className="settings-section-title danger">Zona de peligro</h3>
          <p className="settings-danger-text">Una vez que eliminés tu cuenta, todos tus datos serán borrados permanentemente.</p>
          <button className="btn-danger">Eliminar cuenta</button>
        </div>

      </div>
    </div>
  )
}