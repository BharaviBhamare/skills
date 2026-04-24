import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Login from './Login';
import StudentPortal from './StudentPortal';
import StudentDashboard from './StudentDashboard';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [userData, setUserData] = useState(null);

  const handleLoginSuccess = (user) => {
    setIsLoggedIn(true);
    setUserRole(user.role);
    setUserData(user);
    localStorage.setItem('userSession', JSON.stringify({ role: user.role, userData: user }));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setUserData(null);
    localStorage.removeItem('userSession');
  };

  // Check for existing session
  React.useEffect(() => {
    const session = localStorage.getItem('userSession');
    if (session) {
      const { role, userData: data } = JSON.parse(session);
      setIsLoggedIn(true);
      setUserRole(role);
      setUserData(data);
    }
  }, []);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />

        {/* Login Route */}
        <Route
          path="/login"
          element={
            !isLoggedIn ? (
              <Login onLoginSuccess={handleLoginSuccess} />
            ) : (
              <Navigate to={userRole === 'student' ? '/portal' : '/dashboard'} />
            )
          }
        />

        {/* Student Portal Route */}
        <Route
          path="/portal"
          element={
            isLoggedIn && userRole === 'student' ? (
              <div className="app-container">
                <div className="app-header">
                  <div className="header-left">
                    <h1>Student Portal</h1>
                    <p>Welcome, {userData?.name}!</p>
                  </div>
                  <button className="logout-btn" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
                <StudentPortal />
              </div>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Admin Dashboard Route */}
        <Route
          path="/dashboard"
          element={
            isLoggedIn && userRole === 'officer' ? (
              <div className="app-container">
                <div className="app-header">
                  <div className="header-left">
                    <h1>Admin Dashboard</h1>
                    <p>Welcome, Officer {userData?.name}!</p>
                  </div>
                  <div className="header-right">
                    <span className="employee-id">ID: {userData?.employeeId}</span>
                    <button className="logout-btn" onClick={handleLogout}>
                      Logout
                    </button>
                  </div>
                </div>
                <StudentDashboard />
              </div>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
