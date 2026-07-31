import { useState } from 'react'
import ExerciseLog from './ExerciseLog'

interface Set {
  order: number
  reps: number
  weight: number
  set_type: string
}

interface Exercise {
  name: string
  sets: Set[]
}

interface WorkoutCardProps {
  routineName: string
  startTime: string
  durationMinutes: string
  totalWeight: number
  exercises: Exercise[]
}

export default function WorkoutCard({ routineName, startTime, durationMinutes, totalWeight, exercises }: WorkoutCardProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="workout-card">
      <div className="workout-card-header" onClick={() => setExpanded(!expanded)}>
        <div className="workout-card-top">
            <div>
            <h2 className="workout-name">{routineName}</h2>
            <span className="workout-time">{startTime}</span>
            </div>
        </div>
        <div className="workout-stats">
            <div className="workout-stat">
            <span className="stat-value">{durationMinutes}</span>
            <span className="stat-label">min</span>
            </div>
            <div className="workout-stat">
            <span className="stat-value">{totalWeight}</span>
            <span className="stat-label">kg total</span>
            </div>
        </div>
        <div className={`workout-arrow ${expanded ? 'expanded' : ''}`}>▼</div>
        </div>

      {expanded && (
        <div className="workout-exercises">
          {exercises.map((ex, i) => (
            <ExerciseLog key={i} {...ex} />
          ))}
        </div>
      )}
    </div>
  )
}