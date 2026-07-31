interface SetLogProps {
  order: number
  reps: number
  weight: number
  set_type: string
}

export default function SetLog({ order, reps, weight, set_type }: SetLogProps) {
  return (
    <div className="set-log">
      <span className="set-order">SET {order}</span>
      {set_type !== 'NORMAL' && <span className="set-type">{set_type}</span>}
      <span className="set-data">{reps} reps</span>
      <span className="set-separator">·</span>
      <span className="set-data">{weight} kg</span>
    </div>
  )
}