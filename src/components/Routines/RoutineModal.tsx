import { useState, useEffect } from 'react'
import ExerciseCatalogModal from './ExerciseCatalogModal'
import ExerciseItem from './ExerciseItem'
import { useRoutineBuilder } from '../hooks/useRoutineBuilder'
import { getRoutineById } from '../services/routine.service'
import type { Exercise, Routine } from '../types/RoutineTypes'
import './RoutineModal.css'
import './ExerciseItem.css'

interface RoutineModalProps {
  onClose: () => void
  onSave: (name: string, exercises: Exercise[]) => void
  routine?: Routine
}

export default function RoutineModal({ onClose, onSave, routine }: RoutineModalProps) {
  const [showCatalog, setShowCatalog] = useState(false)
  const [loading, setLoading] = useState(!!routine)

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
    setInitialData,
  } = useRoutineBuilder(
    (name, exercises) => {
      onSave(name, exercises)
      onClose()
    },
    routine ? { name: routine.name, exercises: routine.exercises || [] } : undefined
  )

  useEffect(() => {
    if (routine?.routine_id) {
      async function fetchFullRoutine() {
        try {
          const fullRoutine = await getRoutineById(routine!.routine_id)
          setInitialData({
            name: fullRoutine.name,
            exercises: fullRoutine.exercises || []
          })
        } catch (error) {
          console.error('Error loading full routine:', error)
        } finally {
          setLoading(false)
        }
      }
      fetchFullRoutine()
    } else {
      setLoading(false)
    }
  }, [routine?.routine_id])

  if (loading) {
    return (
      <div className="modal-overlay">
        <div className="modal">
          <p className="modal-empty">Cargando rutina...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="modal-overlay">
        <div className="modal" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <h2>{routine ? 'Editar rutina' : 'Nueva rutina'}</h2>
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