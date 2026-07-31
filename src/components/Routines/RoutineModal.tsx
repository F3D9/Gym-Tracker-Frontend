import { useState } from 'react'
import ExerciseCatalogModal from './ExerciseCatalogModal'
import ExerciseItem from './ExerciseItem'
import { useRoutineBuilder } from '../hooks/useRoutineBuilder'
import type { Exercise } from '../types/RoutineTypes'
import './RoutineModal.css'
import './ExerciseItem.css'

interface RoutineModalProps {
  onClose: () => void
  onSave: (name: string, exercises: Exercise[]) => void
}

export default function RoutineModal({ onClose, onSave }: RoutineModalProps) {
  const [showCatalog, setShowCatalog] = useState(false)

  const {
    name,
    setName,
    exercises,
    isSaving,
    saveError,
    canSave,
    addExercise,
    removeExercise,
    addSet,
    removeSet,
    updateSet,
    save,
  } = useRoutineBuilder((name, exercises) => {
    onSave(name, exercises)
    onClose()
  })

  return (
    <>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <h2>Nueva rutina</h2>
            <button className="modal-close" onClick={onClose}>✕</button>
          </div>

          <div className="modal-body">
            <div className="form-group">
              <label>Nombre</label>
              <input
                type="text"
                placeholder="Ej: Push Day"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>

            <div className="modal-exercises">
              {exercises.length === 0 ? (
                <p className="modal-empty">No hay ejercicios agregados</p>
              ) : (
                exercises.map((ex, i) => (
                  <ExerciseItem
                    key={ex.exercise_id}
                    index={i}
                    name={ex.name}
                    sets={ex.sets}
                    onRemoveExercise={() => removeExercise(ex.exercise_id)}
                    onAddSet={() => addSet(ex.exercise_id)}
                    onRemoveSet={order => removeSet(ex.exercise_id, order)}
                    onUpdateSet={(order, field, value) => updateSet(ex.exercise_id, order, field, value)}
                  />
                ))
              )}
            </div>

            <button className="btn-add-exercise" onClick={() => setShowCatalog(true)}>
              + Agregar ejercicio
            </button>

            {saveError && <p className="modal-save-error">{saveError}</p>}
          </div>

          <div className="modal-footer">
            <button className="btn-ghost" onClick={onClose} disabled={isSaving}>
              Cancelar
            </button>
            <button className="btn-accent" onClick={save} disabled={!canSave}>
              {isSaving ? 'Guardando...' : 'Guardar rutina'}
            </button>
          </div>
        </div>
      </div>

      {showCatalog && (
        <ExerciseCatalogModal
          onClose={() => setShowCatalog(false)}
          onAdd={exercise => {
            addExercise(exercise)
            setShowCatalog(false)
          }}
        />
      )}
    </>
  )
}