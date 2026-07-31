import { useState } from 'react'
import { CreateRoutine, ApiError } from '../services/routine.service'
import type { Exercise, SetType } from '../types/RoutineTypes'

const EMPTY_SET = (order: number) => ({
  order,
  reps: 10,
  weight: 0,
  set_type: 'NORMAL' as SetType,
})

export function useRoutineBuilder(onSaved: (name: string, exercises: Exercise[]) => void) {
  const [name, setName] = useState('')
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const addExercise = (exercise: { exercise_id: number; name: string; photo_url?: string }) => {
    const alreadyAdded = exercises.some(e => e.exercise_id === exercise.exercise_id)
    if (alreadyAdded) return

    setExercises(prev => [
      ...prev,
      { ...exercise, sets: [1, 2, 3].map(EMPTY_SET) },
    ])
  }

  const removeExercise = (exerciseId: number) => {
    setExercises(prev => prev.filter(ex => ex.exercise_id !== exerciseId))
  }

  const addSet = (exerciseId: number) => {
    setExercises(prev =>
      prev.map(ex =>
        ex.exercise_id === exerciseId
          ? { ...ex, sets: [...ex.sets, EMPTY_SET(ex.sets.length + 1)] }
          : ex
      )
    )
  }

  const removeSet = (exerciseId: number, order: number) => {
    setExercises(prev =>
      prev.map(ex => {
        if (ex.exercise_id !== exerciseId) return ex
        const remaining = ex.sets
          .filter(s => s.order !== order)
          .map((s, i) => ({ ...s, order: i + 1 })) // renumera consecutivo
        return { ...ex, sets: remaining }
      })
    )
  }

  const updateSet = (
    exerciseId: number,
    order: number,
    field: 'reps' | 'weight' | 'set_type',
    value: number | string
  ) => {
    setExercises(prev =>
      prev.map(ex => {
        if (ex.exercise_id !== exerciseId) return ex
        return {
          ...ex,
          sets: ex.sets.map(s =>
            s.order === order ? ({ ...s, [field]: value } as typeof s) : s
          ),
        }
      })
    )
  }

  const canSave = name.trim().length > 0 && exercises.length > 0 && !isSaving

  const save = async () => {
    if (!canSave) return
    setIsSaving(true)
    setSaveError(null)

    try {
      await CreateRoutine(name, exercises)
      onSaved(name, exercises)
    } catch (err) {
      console.log('Error al guardar rutina:', err)
      setSaveError(err instanceof ApiError ? err.message : 'Error inesperado al guardar')
    } finally {
      setIsSaving(false)
    }
  }

  return {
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
  }
}