import './Routines.css'

interface RoutineCardProps {
  id?: number
  name?: string
  exerciseCount?: number
  onCreate?: () => void
  onStart?: () => void
  onEdit?: () => void
  onDelete?: () => void
}

export default function RoutineCard({ id, name, exerciseCount, onCreate, onStart, onEdit, onDelete }: RoutineCardProps) {
  if (!id) {
    return (
      <button className="routine-card routine-card-create" onClick={onCreate}>
        <span>+ Crear rutina</span>
      </button>
    )
  }

  return (
    <div className="routine-card">
      <div className="routine-card-top">
        <div>
          <h2 className="routine-name">{name}</h2>
          <span className="routine-meta">{exerciseCount} ejercicios</span>
        </div>
        <div className="routine-menu">
          <button className="routine-menu-btn">···</button>
          <div className="routine-dropdown">
            <button onClick={onEdit}>Modificar</button>
            <button className="dropdown-danger" onClick={onDelete}>Eliminar</button>
          </div>
        </div>
      </div>
      <button className="routine-start-btn" onClick={onStart}>Iniciar</button>
    </div>
  )
}