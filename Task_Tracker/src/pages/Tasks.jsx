import { useState } from 'react';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import { useTasks } from '../context/TaskContext';

export default function Tasks() {
  const { tasks, isLoading, updateTask, toggleTaskStatus, deleteTask } = useTasks();
  const [editingTask, setEditingTask] = useState(null);

  if (isLoading) return <div>Loading...</div>;

  const handleFormSubmit = (taskData) => {
    updateTask(taskData);
    setEditingTask(null);
  };

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-serif)', marginBottom: '20px' }}>All Tasks</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>A complete list of everything logged in the system.</p>
      
      <TaskList 
        tasks={tasks} 
        onToggleStatus={toggleTaskStatus} 
        onDelete={deleteTask}
        onEdit={(task) => setEditingTask(task)}
      />

      {editingTask && (
        <TaskForm 
          onSubmit={handleFormSubmit} 
          onClose={() => setEditingTask(null)} 
          initialData={editingTask}
        />
      )}
    </div>
  );
}

