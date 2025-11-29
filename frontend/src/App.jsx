import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  Navigate,
} from 'react-router-dom';

import RoomsPage from './pages/RoomsPage';
import BookingsPage from './pages/BookingsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardPage from './pages/DashboardPage';
import GuestsPage from './pages/GuestsPage';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Navbar() {
  const navigate = useNavigate();
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.info('Logged out');
    navigate('/login');
  };

  return (
    <div className="navbar">
      <div className="nav-links">
        {user && (
          <>
            <Link to="/dashboard" className="nav-link nav-link-outline">
              Dashboard
            </Link>
            <Link to="/rooms" className="nav-link nav-link-outline">
              Rooms
            </Link>
            <Link to="/bookings" className="nav-link nav-link-outline">
              Bookings
            </Link>
            <Link to="/guests" className="nav-link nav-link-outline">
              Guests
            </Link>
          </>
        )}

        {!user && (
          <>
            <Link to="/login" className="nav-link nav-link-primary">
              Login
            </Link>
            <Link to="/register" className="nav-link nav-link-outline">
              Register
            </Link>
          </>
        )}
      </div>

      {user && (
        <div className="user-info">
          <span>
            Hello, <strong>{user.name}</strong> ({user.role})
          </span>
          <button className="btn btn-ghost" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

function App() {
  const hasToken = !!localStorage.getItem('token');

  return (
    <Router>
      <div className="app-container">
        <h1 className="app-title">Hotel Management System</h1>
        <p className="app-subtitle">
          MERN stack project with authentication, rooms, bookings and guests
          management.
        </p>

        <Navbar />

        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/rooms"
            element={
              <ProtectedRoute>
                <RoomsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/bookings"
            element={
              <ProtectedRoute>
                <BookingsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/guests"
            element={
              <ProtectedRoute>
                <GuestsPage />
              </ProtectedRoute>
            }
          />

          {/* Default route */}
          <Route
            path="*"
            element={
              hasToken ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>
      </div>

      {/* Toast container – global popup area */}
      <ToastContainer position="top-right" autoClose={2000} />
    </Router>
  );
}

export default App;
