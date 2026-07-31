import { useState, useEffect } from 'react'
import './RoutineModal.css'
import { getExercises } from '../services/routine.service'

interface Exercise {
  exercise_id: number
  name: string
  photo_url?: string
}

interface ExerciseCatalogModalProps {
  onClose: () => void
  onAdd: (exercise: Exercise) => void
}

export default function ExerciseCatalogModal({ onClose, onAdd }: ExerciseCatalogModalProps) {
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getExercises()
      .then(setExercises)
      .catch(() => setError('No se pudieron cargar los ejercicios'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Catálogo de ejercicios</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          {loading && <p className="modal-empty">Cargando ejercicios...</p>}
          {error && <p className="modal-empty">{error}</p>}

          {!loading && !error && (
            <div className="catalog-list">
              {exercises.map(ex => (
                <div key={ex.exercise_id} className="catalog-item">
                  <div className="catalog-item-left">
                    <div className="catalog-placeholder">
                      {ex.photo_url && <img src={ex.photo_url} alt={ex.name} />}
                    </div>
                    <span className="catalog-name">{ex.name}</span>
                  </div>
                  <button
                    className="catalog-add-btn"
                    onClick={() => {
                      onAdd(ex)
                      onClose()
                    }}
                  >
                    +
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}