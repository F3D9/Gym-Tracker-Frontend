import type { Exercise} from '../types/RoutineTypes'
import type { WorkoutExercise } from '../types/WorkoutTypes'

const API_URL = import.meta.env.VITE_API_URL

export class ApiError extends Error {}

export async function CreateRoutine(name: string, exercises: Exercise[]) {
  const exercise_count = exercises.length;
  const sets = exercises.flatMap((exercise, exIndex) =>
    exercise.sets.map((set) => ({
      exercise_id: exercise.exercise_id,
      exercise_order: exIndex + 1,
      set_order: set.order,
      reps: set.reps,
      weight: set.weight,
      set_type: set.set_type,
    }))
  )
  
  const res = await fetch(`${API_URL}/routines`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({name,sets,exercise_count:exercise_count}),
  })

  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(body?.message || 'No se pudo guardar la rutina')
  }

  return res.json()
}

export async function UpdateRoutine(id: number, name: string, exercises: Exercise[]) {
  const exercise_count = exercises.length;
  const sets = exercises.flatMap((exercise, exIndex) =>
    exercise.sets.map((set) => ({
      exercise_id: exercise.exercise_id,
      exercise_order: exIndex + 1,
      set_order: set.order,
      reps: set.reps,
      weight: set.weight,
      set_type: set.set_type,
    }))
  )

  const res = await fetch(`${API_URL}/routines/${id}`, {
    method: 'PUT',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, sets, exercise_count }),
  })

  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(body?.message || 'No se pudo actualizar la rutina')
  }

  return res.json()
}

export async function LoadRoutines(){
  const res = await fetch(`${API_URL}/routines`,{
    method:'GET',
    credentials:'include',
    headers: { 'Content-Type': 'application/json' },
  })
  const data = await res.json();

  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(body?.message || 'No se pudo cargar las rutinas')
  }
  
  return data;
}

export async function getRoutineById(routine_id:number){
  const res = await fetch(`${API_URL}/routines/${routine_id}`,{
    method:'GET',
    credentials:'include',
    headers: { 'Content-Type': 'application/json' },
  })
  const data = await res.json();

  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(body?.message || 'No se pudo cargar las rutinas')
  }
  
  return data;
}

export async function deleteRoutine(id:number){
  const res = await fetch(`${API_URL}/routines/${id}`,{
    method:'DELETE',
    credentials:'include',
    headers: { 'Content-Type': 'application/json' },
  })

  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(body?.message || 'No se pudo eliminar la rutina')
  }
  
}

export async function getExercises(){
  const res = await fetch(`${API_URL}/exercises`,{
    method:'GET',
    credentials:'include',
    headers: { 'Content-Type': 'application/json' },
  })

  const data = await res.json();

  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(body?.message || 'No se pudo cargar los ejercicios')
  }

  return data;
}

export async function CreateWorkout(
  exercises: WorkoutExercise[],
  duration: number,
  routine_id:number
) {
  const exercise_count = exercises.length

  const sets = exercises.flatMap((exercise, exIndex) =>
    exercise.sets
      .filter(set => set.completed) 
      .map((set) => ({
        exercise_id: exercise.exercise_id,
        exercise_order: exIndex + 1,
        set_order: set.order,
        reps: Number(set.reps),
        weight: Number(set.weight),
        set_type: set.set_type,
      }))
    )

  const total_volume = Math.round(
    sets.reduce((sum, s) => sum + s.reps * s.weight, 0)
  )

  const res = await fetch(`${API_URL}/workout`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ routine_id,sets, exercise_count, duration, total_volume }),
  })

  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(body?.message || 'No se pudo guardar el entrenamiento')
  }

  return res.json()
}

export async function loadWorkouts(){
  const res = await fetch(`${API_URL}/workout/user`,{
    method:'GET',
    credentials:'include',
    headers: { 'Content-Type': 'application/json' },
  })
  const data = await res.json();

  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(body?.message || 'No se pudo cargar las rutinas')
  }

  return data;
}

export async function loadPreviousWorkout(routineId:number){
  const res = await fetch(`${API_URL}/workout/last/${routineId}`,{
    method:'GET',
    credentials:'include',
    headers: { 'Content-Type': 'application/json' },
  })
  const data = await res.json();

  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(body?.message || 'No se pudo cargar el ultimo entrenamiento')
  }

  return data;
}

export async function deleteWorkout(routineId:number){
  const res = await fetch(`${API_URL}/workout/${routineId}`,{
    method:'DELETE',
    credentials:'include',
    headers: { 'Content-Type': 'application/json' },
  })

  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(body?.message || 'No se pudo eliminar el entrenamiento')
  }
}

