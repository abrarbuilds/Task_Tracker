export default function TaskCard({ task, onToggleTask, onDeleteTask }) {
  return (
    <article className={`task-card ${task.completed ? 'completed' : ''}`}>
      <div className="task-card-top">
        <div>
          <div className="task-meta">
            <span className="task-priority">{task.priority}</span>
            <span className={`task-status ${task.completed ? 'done' : 'pending'}`}>
              {task.completed ? 'Completed' : 'Pending'}
            </span>
          </div>
          <h2 className="task-title">{task.title}</h2>
        </div>
        <div className="card-actions">
          <button className="secondary-button" onClick={() => onToggleTask(task.id)}>
            {task.completed ? 'Mark Pending' : 'Mark Completed'}
          </button>
          <button className="danger-button" onClick={() => onDeleteTask(task.id)}>
            Delete
          </button>
        </div>
      </div>
      <p className="task-description">{task.description}</p>
    </article>
  )
}
