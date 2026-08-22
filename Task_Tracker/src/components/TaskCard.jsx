export default function TaskCard({ task, onToggleStatus, onDelete }) {
  const { id, title, description, priority, completed } = task;

  return (
    <div className={`task-card ${completed ? 'completed' : ''}`}>
      <div className={`status-stamp ${completed ? 'done' : 'pending'}`}>
        {completed ? 'DONE' : 'PENDING'}
      </div>
      
      <div className="task-card-header">
        <span>{id}</span>
        <span>PRIORITY: {priority.toUpperCase()}</span>
      </div>
      
      <h3 className="task-card-title">{title}</h3>
      <p className="task-card-desc">{description}</p>
      
      <hr className="task-card-divider" />
      
      <div className="task-card-actions">
        <button 
          className={`action-btn ${completed ? 'reopen' : 'done'}`}
          onClick={() => onToggleStatus(id)}
        >
          {completed ? '⟲ REOPEN' : '✓ MARK DONE'}
        </button>
        
        <button 
          className="action-btn delete"
          onClick={() => onDelete(id)}
        >
          🗑 DELETE
        </button>
      </div>
    </div>
  );
}

