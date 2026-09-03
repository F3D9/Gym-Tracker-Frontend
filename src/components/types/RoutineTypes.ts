export type SetType = 'NORMAL' | 'WARMUP' | 'DROPSET' | 'SUPERSET' | 'TOPSET' | 'BACKOFF' | 'ASSISTED'

export interface SetRow {
  order: number
  reps: number
  weight: number
  set_type: SetType
}

export interface Exercise {
  exercise_id: number
  name: string
  photo_url?: string
  sets: SetRow[]
}

export interface Routine {
  routine_id: number
  name: string
  created_at?: string
  exercises?: Exercise[]
}