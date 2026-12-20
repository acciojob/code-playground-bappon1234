import React, { useState } from 'react';
import './../styles/App.css';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
} from 'react-router-dom';

const PrivateRoute = ({ isAuthenticated, children }) => {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const Home = () => {
  return (
    <div>
      <h2>Code Playground (Private Route)</h2>
      <p>Welcome! You are viewing protected content because you are authenticated.</p>
    </div>
  );
};

const Login = ({ isAuthenticated, toggleAuth }) => {
  const navigate = useNavigate();

  const handleAuthAction = () => {
    toggleAuth();
    if (!isAuthenticated) {
      navigate('/');
    }
  };

  return (
    <div>
      <h2>Login Page</h2>
      <p>
        {isAuthenticated
          ? 'You are currently logged in.'
          : 'Please log in to access the Code Playground.'}
      </p>
      <button onClick={handleAuthAction}>
        {isAuthenticated ? 'Log Out' : 'Log In'}
      </button>
    </div>
  );
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const toggleAuth = () => {
    setIsAuthenticated((prevStatus) => !prevStatus);
  };

  return (
    <Router>
      <div className="main-container">
        <header>
          <nav style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
            <Link to="/">Code Playground (Private)</Link>
            <Link to="/login">Login</Link>
          </nav>

          <p>
            <strong>Authentication Status:</strong>{' '}
            {isAuthenticated ? 'Authenticated' : 'Not Authenticated'}
          </p>
        </header>

        <hr />

        <Routes>
          <Route
            path="/login"
            element={
              <Login
                isAuthenticated={isAuthenticated}
                toggleAuth={toggleAuth}
              />
            }
          />
          <Route
            path="/"
            element={
              <PrivateRoute isAuthenticated={isAuthenticated}>
                <Home />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}
