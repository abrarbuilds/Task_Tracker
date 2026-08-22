import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import TaskDetails from './pages/TaskDetails';
import About from './pages/About';
import './App.css';

function App() {
  return (
    <TaskProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/tasks/:id" element={<TaskDetails />} />
            <Route path="/about" element={<About />} />
          </Routes>
          <div className="end-marker">
            - END OF LOG -
          </div>
        </div>
      </Router>
    </TaskProvider>
  );
}

export default App;
