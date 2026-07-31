import type { SetRow } from '../types/RoutineTypes'
import SetTypeSelector from './SetTypeSelector'

interface ExerciseItemProps {
  index: number
  name: string
  sets: SetRow[]
  onRemoveExercise: () => void
  onAddSet: () => void
  onRemoveSet: (order: number) => void
  onUpdateSet: (
    order: number,
    field: 'reps' | 'weight' | 'set_type',
    value: number | string
  ) => void
}

export default function ExerciseItem({
  index,
  name,
  sets,
  onRemoveExercise,
  onAddSet,
  onRemoveSet,
  onUpdateSet,
}: ExerciseItemProps) {
  const handleNumberChange = (
    order: number,
    field: 'reps' | 'weight',
    raw: string
  ) => {
    const value = raw === '' ? 0 : Number(raw)
    onUpdateSet(order, field, Number.isNaN(value) ? 0 : value)
  }

  return (
    <div className="modal-exercise-item">
      <div className="modal-exercise-header">
        <div className="modal-exercise-info">
          <span className="modal-exercise-name">{name}</span>
        </div>

        <button
          type="button"
          className="remove-exercise-btn"
          onClick={onRemoveExercise}
          aria-label={`Quitar ${name} de la rutina`}
        >
          ✕
        </button>
      </div>

      <div className="exercise-table">
        <div className="exercise-table-header">
          <span>SET</span>
          <span>KG</span>
          <span>REPS</span>
          <span />
        </div>

        {sets.map(set => (
          <div key={set.order} className="exercise-set-row">
            <SetTypeSelector
              value={set.set_type}
              onChange={type => onUpdateSet(set.order, 'set_type', type)}
              fallbackLabel={set.order}
            />

            <input
              type="number"
              inputMode="decimal"
              min={0}
              step={1}
              className="set-input"
              value={set.weight === 0 ? '' : set.weight}
              onChange={e =>
                handleNumberChange(set.order, 'weight', e.target.value)
              }
              aria-label="Peso en kilogramos"
            />

            <input
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              className="set-input"
              value={set.reps === 0 ? '' : set.reps}
              onChange={e =>
                handleNumberChange(set.order, 'reps', e.target.value)
              }
              aria-label="Repeticiones"
            />

            <button
              type="button"
              className="remove-set-btn"
              disabled={sets.length === 1}
              onClick={() => onRemoveSet(set.order)}
              aria-label={`Quitar serie ${set.order}`}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <button type="button" className="btn-add-set" onClick={onAddSet}>
        + Agregar serie
      </button>
    </div>
  )
}