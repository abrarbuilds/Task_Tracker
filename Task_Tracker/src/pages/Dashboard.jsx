import { useState } from 'react';
import Header from '../components/Header';
import TaskStats from '../components/TaskStats';
import FilterTabs from '../components/FilterTabs';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import { useTasks } from '../context/TaskContext';

export default function Dashboard() {
  const { tasks, isLoading, addTask, updateTask, toggleTaskStatus, deleteTask } = useTasks();
  const [filter, setFilter] = useState('ALL');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  if (isLoading) return <div>Loading...</div>;

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const counts = { total: totalTasks, pending: pendingTasks, completed: completedTasks };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'PENDING') return !task.completed;
    if (filter === 'COMPLETED') return task.completed;
    return true;
  });

  const handleFormSubmit = (taskData) => {
    if (editingTask) {
      updateTask(taskData);
    } else {
      addTask(taskData);
    }
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const openEdit = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  return (
    <div>
      <Header totalTasks={totalTasks} />
      
      <TaskStats 
        total={totalTasks} 
        pending={pendingTasks} 
        completed={completedTasks} 
      />
      
      <FilterTabs 
        currentFilter={filter} 
        setFilter={setFilter} 
        counts={counts} 
      />
      
      <TaskList 
        tasks={filteredTasks} 
        onToggleStatus={toggleTaskStatus} 
        onDelete={deleteTask}
        onEdit={openEdit}
      />
      
      <button 
        className="add-btn" 
        onClick={() => setIsFormOpen(true)}
      >
        + NEW ENTRY
      </button>

      {isFormOpen && (
        <TaskForm 
          onSubmit={handleFormSubmit} 
          onClose={closeForm} 
          initialData={editingTask}
        />
      )}
    </div>
  );
}

