export default function TaskStats({ total, completed, pending }) {
  return (
    <div className="stats">
      <div className="stat-card">
        <span className="stat-value">{total}</span>
        <span>Total</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{completed}</span>
        <span>Completed</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{pending}</span>
        <span>Pending</span>
      </div>
    </div>
  )
}
