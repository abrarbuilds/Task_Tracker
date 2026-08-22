export default function TaskStats({ total, pending, completed }) {
  const formatNum = (num) => num.toString().padStart(2, '0');

  return (
    <div className="stats-container">
      <div className="stat-box">
        <span className="stat-number">{formatNum(total)}</span>
        <span className="stat-label">TOTAL</span>
      </div>
      <div className="stat-box">
        <span className="stat-number" style={{color: 'var(--color-pending)'}}>{formatNum(pending)}</span>
        <span className="stat-label">PENDING</span>
      </div>
      <div className="stat-box">
        <span className="stat-number" style={{color: 'var(--color-done)'}}>{formatNum(completed)}</span>
        <span className="stat-label">COMPLETED</span>
      </div>
    </div>
  );
}

