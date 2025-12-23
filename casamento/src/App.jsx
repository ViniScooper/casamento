import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PublicLayout from './layouts/PublicLayout';
import ProtectedLayout from './layouts/ProtectedLayout';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Story from './pages/Story';
import Details from './pages/Details';
import RSVP from './pages/RSVP';
import Gifts from './pages/Gifts';
import Guestbook from './pages/Guestbook';
import Gallery from './pages/Gallery';
import Groomsmen from './pages/Groomsmen';
import AdminDashboard from './pages/admin/AdminDashboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
          </Route>

          {/* Protected Routes (Guest) */}
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/story" element={<Story />} />
            <Route path="/details" element={<Details />} />
            <Route path="/rsvp" element={<RSVP />} />
            <Route path="/gifts" element={<Gifts />} />
            <Route path="/guestbook" element={<Guestbook />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/groomsmen" element={<Groomsmen />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
