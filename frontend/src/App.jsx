import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';
import axios from 'axios';

// Components
import Layout from './components/Layout';

// Pages
import Dashboard from './pages/Dashboard';
import LeadList from './pages/LeadList';
import Kanban from './pages/Kanban';
import Login from './pages/Login';
import Signup from './pages/Signup';
import PublicContactForm from './pages/PublicContactForm';
import Settings from './pages/Settings';
import Notifications from './pages/Notifications';

// Axios configuration
axios.defaults.withCredentials = true;

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/contact" element={<PublicContactForm />} />
          
          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="leads" element={<LeadList />} />
            <Route path="kanban" element={<Kanban />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
