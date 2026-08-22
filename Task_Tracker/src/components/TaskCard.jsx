import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ConfirmDialog from './ConfirmDialog';

export default function TaskCard({ task, onToggleStatus, onDelete, onEdit }) {
  const { id, title, description, priority, completed } = task;
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();

  const handleDelete = (e) => {
    e.stopPropagation();
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    onDelete(id);
    setShowConfirm(false);
  };

  const handleCardClick = () => {
    navigate(`/tasks/${id}`);
  };

  return (
    <>
      <div 
        className={`task-card ${completed ? 'completed' : ''}`} 
        onClick={handleCardClick}
        style={{ cursor: 'pointer' }}
      >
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
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              className="action-btn" 
              onClick={(e) => { e.stopPropagation(); navigate(`/tasks/${id}`); }} 
              style={{ color: '#333' }}
            >
              👁 VIEW
            </button>
            <button 
              className="action-btn" 
              onClick={(e) => { e.stopPropagation(); onEdit(task); }} 
              style={{ color: '#333' }}
            >
              ✎ EDIT
            </button>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              className={`action-btn ${completed ? 'reopen' : 'done'}`}
              onClick={(e) => { e.stopPropagation(); onToggleStatus(id); }}
            >
              {completed ? '⟲ REOPEN' : '✓ DONE'}
            </button>
            <button 
              className="action-btn delete"
              onClick={handleDelete}
            >
              🗑 DELETE
            </button>
          </div>
        </div>
      </div>
      
      {showConfirm && (
        <ConfirmDialog 
          message={`Are you sure you want to delete task ${id}?`}
          onConfirm={confirmDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </>
  );
}
