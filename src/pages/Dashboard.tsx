import { useState, useEffect } from 'react'
import WorkoutCard from '../components/Routines/WorkoutCard'
import { loadWorkouts } from '../components/services/routine.service'
import '../components/Routines/Dashboard.css'

interface WorkoutSummary {
  routineName: string
  startTime: string
  durationMinutes: string
  totalWeight: number
  exerciseCount: number
  exercises: {
    name: string
    sets: { order: number; reps: number; weight: number; set_type: string }[]
  }[]
}

function formatStartTime(isoDate: string) {
  const date = new Date(isoDate)
  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const year = date.getFullYear()
  return `${hours}:${minutes} - ${day}/${month}/${year}`
}

function formatDuration(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  const pad = (n: number) => n.toString().padStart(2, '0')

  if (h > 0) return `${pad(h)}:${pad(m)}:${pad(s)}`
  return `${pad(m)}:${pad(s)}`
}

export default function Dashboard() {
  const [workouts, setWorkouts] = useState<WorkoutSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadWorkouts()
      .then(data => {
        const mapped: WorkoutSummary[] = data.map((workout: any) => {
          const exerciseMap = new Map<number, { name: string; sets: any[] }>()

          for (const set of workout.sets ?? []) {
            if (!exerciseMap.has(set.exercise_id)) {
              exerciseMap.set(set.exercise_id, {
                name: set.exercise?.name ?? 'Ejercicio',
                sets: [],
              })
            }
            exerciseMap.get(set.exercise_id)!.sets.push({
              order: set.set_order,
              reps: set.reps,
              weight: set.weight,
              set_type: set.set_type,
            })
          }

          return {
            routineName: workout.routine?.name ?? 'Entrenamiento libre',
            startTime: formatStartTime(workout.started_at),
            durationMinutes: formatDuration(workout.duration),
            totalWeight: workout.total_volume,
            exerciseCount: workout.exercise_count,
            exercises: Array.from(exerciseMap.values()),
          }
        })

        setWorkouts(mapped)
      })
      .catch(err => {
        console.error('Error cargando entrenamientos:', err)
        setError('No se pudieron cargar los entrenamientos')
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Historial</h1>
        <span className="dashboard-subtitle">Tus últimos entrenamientos</span>
      </div>

      <div className="dashboard-feed">
        {loading && <p className="modal-empty">Cargando entrenamientos...</p>}
        {error && <p className="modal-empty">{error}</p>}
        {!loading && !error && workouts.length === 0 && (
          <p className="modal-empty">Todavía no registraste entrenamientos</p>
        )}
        {!loading && !error && workouts.map((workout, i) => (
          <WorkoutCard key={i} {...workout} />
        ))}
      </div>
    </div>
  )
}