import SetLog from './SetLog'

interface Set {
  order: number
  reps: number
  weight: number
  set_type: string
}

interface ExerciseLogProps {
  name: string
  sets: Set[]
}

export default function ExerciseLog({ name, sets }: ExerciseLogProps) {
  const totalVolume = sets.reduce((acc, s) => acc + s.reps * s.weight, 0)

  return (
    <div className="exercise-log">
      <div className="exercise-log-header">
        <span className="exercise-name">{name}</span>
        <span className="exercise-volume">{totalVolume} kg vol.</span>
      </div>
      <div className="exercise-sets">
        {sets.map((set, i) => (
          <SetLog key={i} {...set} />
        ))}
      </div>
    </div>
  )
}