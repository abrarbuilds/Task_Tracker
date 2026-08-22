import { createContext, useContext, useState, useEffect } from 'react';

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load from local storage
  useEffect(() => {
    const savedTasks = localStorage.getItem('taskTrackerTasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      setTasks([
        {
          id: 'ID-001',
          title: "Learn React Router",
          description: "Complete the routing assignment using react-router-dom.",
          completed: false,
          priority: "High",
          createdAt: new Date().toISOString()
        }
      ]);
    }
    setIsLoading(false);
  }, []);

  // Save to local storage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('taskTrackerTasks', JSON.stringify(tasks));
    }
  }, [tasks, isLoading]);

  const addTask = (newTask) => {
    const nextIdNumber = tasks.length > 0 
      ? Math.max(...tasks.map(t => parseInt(t.id.split('-')[1]))) + 1 
      : 1;
    
    const taskEntry = {
      ...newTask,
      id: `ID-${nextIdNumber.toString().padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
      completed: false
    };

    setTasks([...tasks, taskEntry]);
  };

  const updateTask = (updatedTask) => {
    setTasks(tasks.map(task => 
      task.id === updatedTask.id ? updatedTask : task
    ));
  };

  const toggleTaskStatus = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      isLoading,
      addTask,
      updateTask,
      toggleTaskStatus,
      deleteTask
    }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}

