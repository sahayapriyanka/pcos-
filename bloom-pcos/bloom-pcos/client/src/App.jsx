import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login         from './pages/Login';
import Dashboard     from './pages/Dashboard';
import CycleTracker  from './pages/CycleTracker';
import DailyLog      from './pages/DailyLog';
import BMICalculator from './pages/BMICalculator';
import FoodGuide     from './pages/FoodGuide';
import HealthTips    from './pages/HealthTips';

const Guard = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ color:'#9d7fb5', padding:'3rem', textAlign:'center' }}>Loading 🌸</div>;
  return user ? children : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <Routes>
      <Route path="/login"     element={<Login />} />
      <Route path="/"          element={<Guard><Dashboard /></Guard>} />
      <Route path="/cycle"     element={<Guard><CycleTracker /></Guard>} />
      <Route path="/log"       element={<Guard><DailyLog /></Guard>} />
      <Route path="/bmi"       element={<Guard><BMICalculator /></Guard>} />
      <Route path="/food"      element={<Guard><FoodGuide /></Guard>} />
      <Route path="/tips"      element={<Guard><HealthTips /></Guard>} />
      <Route path="*"          element={<Navigate to="/" replace />} />
    </Routes>
  );
}
