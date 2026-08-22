import TaskCard from './TaskCard';

export default function TaskList({ tasks, onToggleStatus, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks found.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskCard 
          key={task.id} 
          task={task} 
          onToggleStatus={onToggleStatus} 
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
