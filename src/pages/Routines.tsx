import { useState, useEffect } from 'react'
import RoutineCard from '../components/Routines/Routines'
import CreateRoutineModal from '../components/Routines/RoutineModal'
import WorkoutModal from '../components/Workout/WorkoutModal'
import '../components/Routines/Routines.css'
import { LoadRoutines, deleteRoutine, CreateRoutine, UpdateRoutine } from '../components/services/routine.service'
import type { Routine, Exercise } from '../components/types/RoutineTypes'

export default function Routines() {
  const [showModal, setShowModal] = useState(false)
  const [activeRoutineId, setActiveRoutineId] = useState<number | undefined>(undefined)
  const [editingRoutine, setEditingRoutine] = useState<Routine | undefined>(undefined)
  const [rutinas, setRutinas] = useState<Routine[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchRoutines = async () => {
    try {
      const data = await LoadRoutines()
      setRutinas(data)
    } catch (err) {
      setError('No se pudieron cargar las rutinas')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRoutines()
  }, [])

  const handleSave = async (name: string, exercises: Exercise[]) => {
    try {
      if (editingRoutine) {
        await UpdateRoutine(editingRoutine.routine_id, name, exercises)
      } else {
        await CreateRoutine(name, exercises)
      }
      await fetchRoutines()
      setShowModal(false)
      setEditingRoutine(undefined)
    } catch (err: any) {
      alert(err.message || 'Error al guardar la rutina')
    }
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar esta rutina?')) return
    try {
      await deleteRoutine(id)
      await fetchRoutines()
    } catch (err: any) {
      alert(err.message || 'No se pudo eliminar la rutina')
    }
  }

  if (loading) return <p>Cargando rutinas...</p>
  if (error) return <p>{error}</p>

  return (
    <div className="routines">
      <div className="routines-header">
        <h1>Rutinas</h1>
      </div>
      <div className="routines-grid">
        {rutinas.map(routine => (
          <RoutineCard
            key={routine.routine_id}
            id={routine.routine_id}
            name={routine.name}
            onStart={() => setActiveRoutineId(routine.routine_id)}
            onEdit={() => {
              setEditingRoutine(routine)
              setShowModal(true)
            }}
            onDelete={() => handleDelete(routine.routine_id)}
          />
        ))}
        <RoutineCard onCreate={() => setShowModal(true)} />
      </div>

      {showModal && (
        <CreateRoutineModal
          routine={editingRoutine}
          onClose={() => {
            setShowModal(false)
            setEditingRoutine(undefined)
          }}
          onSave={handleSave}
        />
      )}

      {activeRoutineId !== undefined && (
        <WorkoutModal
          routineId={activeRoutineId}
          onClose={() => setActiveRoutineId(undefined)}
        />
      )}
    </div>
  )
}