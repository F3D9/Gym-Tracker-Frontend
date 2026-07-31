import type { Exercise, SetRow } from './RoutineTypes'

// Extiende Set de rutinas sumando el estado de completado (solo existe en el front)
export interface WorkoutSet extends SetRow {
  completed: boolean
}

// Extiende Exercise de rutinas pero reemplaza sets por WorkoutSet[]
export interface WorkoutExercise extends Omit<Exercise, 'sets'> {
  sets: WorkoutSet[]
}