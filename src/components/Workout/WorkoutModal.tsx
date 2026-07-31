import { useState, useEffect } from 'react'
import type { SetType, Routine, Exercise, SetRow } from '../types/RoutineTypes'
import type { WorkoutExercise } from '../types/WorkoutTypes'
import { CreateWorkout, getRoutineById, loadPreviousWorkout } from '../services/routine.service'
import SetTypeSelector from '../Routines/SetTypeSelector'
import '../Routines/RoutineModal.css'
import './WorkoutModal.css'

interface WorkoutModalProps {
  routineId: number
  onClose: () => void
}

function formatTime(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  const pad = (n: number) => n.toString().padStart(2, '0')
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`
}

export default function WorkoutModal({ routineId, onClose }: WorkoutModalProps) {
  const [routine, setRoutine] = useState<Routine | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [workoutExercises, setWorkoutExercises] = useState<WorkoutExercise[]>([])
  const [workoutName, setWorkoutName] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadWorkout() {
      try {
        const data = await getRoutineById(routineId)
        if (cancelled) return

        setRoutine(data)
        setWorkoutName(data.name)

        const baseExercises: WorkoutExercise[] = data.exercises.map((ex: Exercise) => ({
          ...ex,
          sets: ex.sets.map((s: SetRow) => ({ ...s, completed: false })),
        }))

        // Traemos el último entrenamiento de esta rutina para precargar reps/peso.
        // Si falla o no existe, seguimos con los valores base de la rutina (sin romper el flujo).
        let map = new Map<string, { reps: number; weight: number }>()
        try {
          const lastWorkout = await loadPreviousWorkout(routineId)
          if (lastWorkout) {
            for (const set of lastWorkout.sets) {
              map.set(`${set.exercise_id}-${set.set_order}`, { reps: set.reps, weight: set.weight })
            }
          }
        } catch {
          // sin datos previos, no es un error crítico
        }
        if (cancelled) return

        setPreviousSets(map)

        // Precargamos cada set con su valor anterior (si existe). Así, si no progresaste,
        // alcanza con tildar el check sin volver a tipear nada.
        const mergedExercises = baseExercises.map(ex => ({
          ...ex,
          sets: ex.sets.map(s => {
            const prev = map.get(`${ex.exercise_id}-${s.order}`)
            return prev ? { ...s, reps: prev.reps, weight: prev.weight } : s
          }),
        }))

        setWorkoutExercises(mergedExercises)
      } catch (err) {
        if (cancelled) return
        console.error('Error cargando rutina:', err)
        setError('No se pudo cargar la rutina')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadWorkout()
    return () => {
      cancelled = true
    }
  }, [routineId])

  const [elapsed, setElapsed] = useState(0)
  const [openMenuId, setOpenMenuId] = useState<number | null>(null)

  useEffect(() => {
    const interval = setInterval(() => setElapsed(prev => prev + 1), 1000)
    return () => clearInterval(interval)
  }, [])

  const toggleSet = (exerciseId: number, order: number) => {
    setWorkoutExercises(prev =>
      prev.map(ex => {
        if (ex.exercise_id !== exerciseId) return ex
        return {
          ...ex,
          sets: ex.sets.map(s =>
            s.order === order ? { ...s, completed: !s.completed } : s
          ),
        }
      })
    )
  }

  // Mapa de las series del último entrenamiento de esta rutina, indexado por
  // `exercise_id-set_order`. Si una serie no existía la vez pasada (o nunca
  // se entrenó esta rutina), simplemente no hay entrada en el mapa y se
  // muestra "—" en vez de un dato incorrecto.
  const [previousSets, setPreviousSets] = useState<Map<string, { reps: number; weight: number }>>(new Map())

  function getPreviousSet(previousSets: Map<string, { reps: number; weight: number }>, exerciseId: number, order: number) {
    return previousSets.get(`${exerciseId}-${order}`) ?? null
  }

  const updateSetValue = (
    exerciseId: number,
    order: number,
    field: 'reps' | 'weight',
    rawValue: string
  ) => {
    const value = rawValue === '' ? 0 : Number(rawValue)
    if (Number.isNaN(value)) return

    setWorkoutExercises(prev =>
      prev.map(ex => {
        if (ex.exercise_id !== exerciseId) return ex
        return {
          ...ex,
          sets: ex.sets.map(s =>
            s.order === order ? { ...s, [field]: value } : s
          ),
        }
      })
    )
  }

  const updateSetType = (exerciseId: number, order: number, type: SetType) => {
    setWorkoutExercises(prev =>
      prev.map(ex => {
        if (ex.exercise_id !== exerciseId) return ex
        return {
          ...ex,
          sets: ex.sets.map(s =>
            s.order === order ? { ...s, set_type: type } : s
          ),
        }
      })
    )
  }

  const toggleMenu = (exerciseId: number) => {
    setOpenMenuId(prev => (prev === exerciseId ? null : exerciseId))
  }

  const handleReplaceExercise = (exerciseId: number) => {
    console.log('reemplazar ejercicio', exerciseId)
    setOpenMenuId(null)
  }

  const handleDeleteExercise = (exerciseId: number) => {
    console.log('eliminar ejercicio', exerciseId)
    setOpenMenuId(null)
  }

  const totalSets = workoutExercises.reduce((sum, ex) => sum + ex.sets.length, 0)
  const completedSets = workoutExercises.reduce(
    (sum, ex) => sum + ex.sets.filter(s => s.completed).length,
    0
  )

  const totalVolume = workoutExercises.reduce(
    (sum, ex) => sum + ex.sets.reduce((s, set) => s + set.reps * set.weight, 0),
    0
  )

  if (loading) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <p className="modal-empty">Cargando rutina...</p>
        </div>
      </div>
    )
  }

  if (error || !routine) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <p className="modal-empty">{error || 'Rutina no encontrada'}</p>
          <div className="modal-footer">
            <button className="btn-ghost" onClick={onClose}>Cerrar</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-workout" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <input
            type="text"
            className="modal-header-input"
            value={workoutName}
            onChange={e => setWorkoutName(e.target.value)}
            aria-label="Nombre del entrenamiento"
          />
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="workout-timer">
          <div className="workout-timer-stats">
            <span className="workout-timer-value">{formatTime(elapsed)}</span>
            <span className="workout-volume-value">{totalVolume} kg</span>
          </div>
          <span className="workout-timer-progress">{completedSets}/{totalSets} sets</span>
        </div>

        <div className="modal-body">
          <div className="modal-exercises">
            {workoutExercises.map(ex => (
              <div key={ex.exercise_id} className="workout-exercise-item">
                <div className="workout-exercise-header">
                  <span className="workout-exercise-name">{ex.name}</span>
                  <div className="exercise-menu-wrapper">
                    <button
                      className="exercise-menu-btn"
                      onClick={() => toggleMenu(ex.exercise_id)}
                      aria-label="Opciones del ejercicio"
                    >
                      ⋮
                    </button>
                    {openMenuId === ex.exercise_id && (
                      <div className="exercise-menu-dropdown">
                        <button onClick={() => handleReplaceExercise(ex.exercise_id)}>Reemplazar</button>
                        <button className="danger" onClick={() => handleDeleteExercise(ex.exercise_id)}>
                          Eliminar
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="sets-list">
                  <div className="sets-header-row">
                    <span>Set</span>
                    <span>Previo</span>
                    <span>Kg</span>
                    <span>Reps</span>
                    <span></span>
                  </div>

                  {ex.sets.map(set => {
                    const previous = getPreviousSet(previousSets, ex.exercise_id, set.order)

                    return (
                      <div
                        key={set.order}
                        className={`workout-set-row ${set.completed ? 'set-completed' : ''}`}
                      >
                        <SetTypeSelector
                          value={set.set_type}
                          onChange={type => updateSetType(ex.exercise_id, set.order, type)}
                          fallbackLabel={set.order}
                        />

                        <span className="set-previous">
                          {previous ? `${previous.weight}x${previous.reps}` : '—'}
                        </span>

                        <input
                          type="number"
                          className="set-input"
                          min={0}
                          step={1}
                          value={set.weight === 0 ? '' : set.weight}
                          onChange={e => updateSetValue(ex.exercise_id, set.order, 'weight', e.target.value)}
                          disabled={set.completed}
                        />

                        <input
                          type="number"
                          className="set-input"
                          min={0}
                          step={1}
                          value={set.reps === 0 ? '' : set.reps}
                          onChange={e => updateSetValue(ex.exercise_id, set.order, 'reps', e.target.value)}
                          disabled={set.completed}
                        />

                        <button
                          className={`set-check-btn ${set.completed ? 'checked' : ''}`}
                          onClick={() => toggleSet(ex.exercise_id, set.order)}
                          aria-label={`Marcar set ${set.order} como completado`}
                        >
                          ✓
                        </button>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-ghost" onClick={onClose}>Cancelar</button>
          <button className="btn-accent" onClick={() => {
            CreateWorkout(workoutName, workoutExercises, elapsed, routineId)
            onClose()
          }}>
            Finalizar entrenamiento
          </button>
        </div>
      </div>
    </div>
  )
}