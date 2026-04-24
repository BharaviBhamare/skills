import React, { useState } from 'react';
import StudentLogin from './StudentLogin';
import PlacementOfficerLogin from './PlacementOfficerLogin';
import './Login.css';

function Login({ onLoginSuccess }) {
  const [selectedRole, setSelectedRole] = useState(null);

  return (
    <div className="login-container">
      {!selectedRole ? (
        // Role Selection Screen
        <div className="role-selection">
          <div className="login-header">
            <h1>🎓 Smart Student Generator</h1>
            <p>Please select your role to continue</p>
          </div>
          
          <div className="role-buttons">
            <button
              className="role-btn student-btn"
              onClick={() => setSelectedRole('student')}
            >
              <span className="role-icon">👨‍🎓</span>
              <span className="role-title">Student</span>
              <span className="role-desc">Access your portal and submit details</span>
            </button>

            <button
              className="role-btn officer-btn"
              onClick={() => setSelectedRole('officer')}
            >
              <span className="role-icon">👨‍💼</span>
              <span className="role-title">Placement Officer</span>
              <span className="role-desc">Manage students and placements</span>
            </button>
          </div>
        </div>
      ) : selectedRole === 'student' ? (
        <StudentLogin 
          onBackClick={() => setSelectedRole(null)}
          onLoginSuccess={onLoginSuccess}
        />
      ) : (
        <PlacementOfficerLogin 
          onBackClick={() => setSelectedRole(null)}
          onLoginSuccess={onLoginSuccess}
        />
      )}
    </div>
  );
}

export default Login;
