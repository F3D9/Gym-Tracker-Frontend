import { useEffect, useRef, useState } from 'react'
import type { SetType } from '../types/RoutineTypes'
import './ExerciseItem.css'

interface SetTypeSelectorProps {
  value: SetType
  onChange: (type: SetType) => void
  // Qué mostrar en el botón cuando el tipo es NORMAL (no tiene letra corta).
  // En ExerciseItem se usa el número de orden del set; en WorkoutModal podés
  // pasar lo mismo o lo que tenga sentido ahí.
  fallbackLabel: string | number
}

const SET_TYPE_LABELS: Record<SetType, string> = {
  NORMAL: 'NORMAL',
  WARMUP: 'WARMUP',
  DROPSET: 'DROPSET',
  SUPERSET: 'SUPERSET',
  TOPSET: 'TOPSET',
  BACKOFF: 'BACKOFF',
  ASSISTED: 'ASISTED',
}

const SET_TYPE_SHORT: Record<SetType, string> = {
  NORMAL: '',
  WARMUP: 'W',
  DROPSET: 'D',
  SUPERSET: 'S',
  TOPSET: 'T',
  BACKOFF: 'B',
  ASSISTED: 'A',
}

const SET_TYPE_OPTIONS = Object.keys(SET_TYPE_LABELS) as SetType[]

export default function SetTypeSelector({ value, onChange, fallbackLabel }: SetTypeSelectorProps) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const handleClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open])

  const handleSelect = (type: SetType) => {
    onChange(type)
    setOpen(false)
  }

  const label = SET_TYPE_SHORT[value] || fallbackLabel

  return (
    <div className="set-order-wrap" ref={wrapRef}>
      <button
        type="button"
        className={`set-order-btn ${value.toLowerCase()}`}
        onClick={() => setOpen(prev => !prev)}
        aria-label="Cambiar tipo de serie"
      >
        {label}
      </button>

      {open && (
        <div className="set-type-menu">
          {SET_TYPE_OPTIONS.map(type => (
            <button
              key={type}
              type="button"
              className={`set-type-option ${type.toLowerCase()} ${value === type ? 'active' : ''}`}
              onClick={() => handleSelect(type)}
            >
              {SET_TYPE_LABELS[type]}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}