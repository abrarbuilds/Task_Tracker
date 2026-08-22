import { useState, useEffect } from 'react';
import Header from './components/Header';
import TaskStats from './components/TaskStats';
import FilterTabs from './components/FilterTabs';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  // Load tasks from localStorage on initial render
  useEffect(() => {
    const savedTasks = localStorage.getItem('taskTrackerTasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      // Add default mock data if empty
      setTasks([
        {
          id: 'ID-001',
          title: "Learn React Components",
          description: "Complete the assignment on components and state.",
          completed: false,
          priority: "High",
        },
        {
          id: 'ID-002',
          title: "Explore Open Source Repositories",
          description: "Find three repositories related to your domain.",
          completed: true,
          priority: "Medium",
        },
        {
          id: 'ID-003',
          title: "Set up localStorage persistence",
          description: "Wire task state to browser storage so entries survive a refresh.",
          completed: false,
          priority: "Low",
        }
      ]);
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    // skip saving if tasks is empty and it's just the initial mount before load
    // but the previous effect handles initial load synchronously enough.
    // To be safe and ensure we don't wipe out localStorage on first render cycle:
    if (tasks.length > 0) {
      localStorage.setItem('taskTrackerTasks', JSON.stringify(tasks));
    } else {
      // If tasks array is explicitly emptied by user, update localStorage too
      localStorage.setItem('taskTrackerTasks', JSON.stringify([]));
    }
  }, [tasks]);

  const addTask = (newTask) => {
    setTasks([...tasks, newTask]);
    setIsFormOpen(false);
  };

  const toggleTaskStatus = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Derive stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const counts = { total: totalTasks, pending: pendingTasks, completed: completedTasks };

  // Determine next ID number
  const nextIdNumber = tasks.length > 0 
    ? Math.max(...tasks.map(t => parseInt(t.id.split('-')[1]))) + 1 
    : 1;

  // Filter tasks for display
  const filteredTasks = tasks.filter(task => {
    if (filter === 'PENDING') return !task.completed;
    if (filter === 'COMPLETED') return task.completed;
    return true;
  });

  return (
    <div className="app-container">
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
      />
      
      <button 
        className="add-btn" 
        onClick={() => setIsFormOpen(true)}
      >
        + NEW ENTRY
      </button>

      {isFormOpen && (
        <TaskForm 
          onAdd={addTask} 
          onClose={() => setIsFormOpen(false)} 
          nextIdNumber={nextIdNumber}
        />
      )}

      <div className="end-marker">
        - END OF LOG -
      </div>
    </div>
  );
}

export default App;
