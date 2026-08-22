import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import ConfirmDialog from '../components/ConfirmDialog';
import TaskForm from '../components/TaskForm';

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, isLoading, toggleTaskStatus, deleteTask, updateTask } = useTasks();
  
  const [showConfirm, setShowConfirm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  if (isLoading) return <div>Loading...</div>;

  const task = tasks.find(t => t.id === id);

  if (!task) {
    return (
      <div className="empty-state">
        <p>Task not found.</p>
        <Link to="/" style={{ color: 'var(--text-main)', textDecoration: 'underline' }}>Return to Dashboard</Link>
      </div>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    navigate('/');
  };

  const handleEditSubmit = (updatedTask) => {
    updateTask(updatedTask);
    setIsEditing(false);
  };

  return (
    <div className="task-card">
      <Link to="/" style={{ display: 'inline-block', marginBottom: '20px', color: 'var(--text-muted)', textDecoration: 'none', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
        ← BACK TO DASHBOARD
      </Link>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem' }}>{task.title}</h1>
        <div className={`status-stamp ${task.completed ? 'done' : 'pending'}`} style={{ position: 'relative', top: 0, right: 0 }}>
          {task.completed ? 'DONE' : 'PENDING'}
        </div>
      </div>
      
      <div style={{ marginBottom: '30px', backgroundColor: 'var(--bg-color)', padding: '20px', border: '1px solid var(--border-color)' }}>
        <p style={{ marginBottom: '10px' }}><strong>ID:</strong> {task.id}</p>
        <p style={{ marginBottom: '10px' }}><strong>Priority:</strong> {task.priority}</p>
        <p style={{ marginBottom: '10px' }}><strong>Created:</strong> {task.createdAt ? new Date(task.createdAt).toLocaleString() : 'N/A'}</p>
      </div>
      
      <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '10px' }}>Description</h3>
      <p style={{ lineHeight: '1.6', marginBottom: '30px', color: '#555', whiteSpace: 'pre-wrap' }}>
        {task.description}
      </p>

      <hr className="task-card-divider" />

      <div style={{ display: 'flex', gap: '15px' }}>
        <button className={`action-btn ${task.completed ? 'reopen' : 'done'}`} onClick={() => toggleTaskStatus(task.id)}>
          {task.completed ? '⟲ REOPEN TASK' : '✓ MARK AS DONE'}
        </button>
        <button className="action-btn" onClick={() => setIsEditing(true)} style={{ color: '#333' }}>
          ✎ EDIT TASK
        </button>
        <button className="action-btn delete" onClick={() => setShowConfirm(true)}>
          🗑 DELETE TASK
        </button>
      </div>

      {showConfirm && (
        <ConfirmDialog 
          message={`Are you sure you want to permanently delete "${task.title}"?`}
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}

      {isEditing && (
        <TaskForm 
          initialData={task}
          onSubmit={handleEditSubmit}
          onClose={() => setIsEditing(false)}
        />
      )}
    </div>
  );
}

