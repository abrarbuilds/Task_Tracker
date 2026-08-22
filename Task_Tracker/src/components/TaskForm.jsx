import { useState } from 'react';

export default function TaskForm({ onAdd, onClose, nextIdNumber }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const formattedId = `ID-${nextIdNumber.toString().padStart(3, '0')}`;
    
    onAdd({
      id: formattedId,
      title,
      description,
      priority,
      completed: false
    });
    
    setTitle('');
    setDescription('');
    setPriority('Medium');
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>New Task Entry</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Learn React Components"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              className="form-control"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide more details about the task..."
              rows="3"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              className="form-control"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              Save Entry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

