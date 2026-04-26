import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Landing from './pages/Landing';
import './index.css';

function App() {
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route 
          path="/dashboard" 
          element={
            user ? (
              user.role === 'ADMIN' ? <AdminDashboard /> : <UserDashboard />
            ) : (
              <Navigate to="/login" />
            )
          } 
        />
        
        <Route path="/" element={<Landing />} />
      </Routes>
    </Router>
  );
}

export default App;
