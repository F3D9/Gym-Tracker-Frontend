import { useState, useEffect } from 'react'
import RoutineCard from '../components/Routines/Routines'
import CreateRoutineModal from '../components/Routines/RoutineModal'
import WorkoutModal from '../components/Workout/WorkoutModal'
import '../components/Routines/Routines.css'
import { LoadRoutines, deleteRoutine } from '../components/services/routine.service'
import type { Routine } from '../components/types/RoutineTypes'

export default function Routines() {
  const [showModal, setShowModal] = useState(false)
  const [activeRoutineId, setActiveRoutineId] = useState<number | null>(null)
  const [rutinas, setRutinas] = useState<Routine[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    LoadRoutines()
      .then(setRutinas)
      .catch(() => setError('No se pudieron cargar las rutinas'))
      .finally(() => setLoading(false))
  }, [])

  const handleSave = () => {
    setShowModal(false)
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
            onEdit={() => console.log('editar', routine.routine_id)}
            onDelete={() => deleteRoutine(routine.routine_id)}
          />
        ))}
        <RoutineCard onCreate={() => setShowModal(true)} />
      </div>

      {showModal && (
        <CreateRoutineModal
          onClose={() => setShowModal(false)}
          onSave={handleSave}
        />
      )}

      {activeRoutineId !== null && (
        <WorkoutModal
          routineId={activeRoutineId}
          onClose={() => setActiveRoutineId(null)}
        />
      )}
    </div>
  )
}