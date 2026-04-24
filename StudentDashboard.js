import React, { useState, useEffect, useMemo } from 'react';
import { calculateCompetencyScore, generateMockStudents, getScoreGrade, calculateCollegeAverage } from './utils/ScoringAlgorithm';
import StudentReport from './StudentReport';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortByScore, setSortByScore] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showReport, setShowReport] = useState(false);

  // Initialize data from localStorage or mock data
  useEffect(() => {
    const storedStudents = localStorage.getItem('submittedStudents');
    if (storedStudents && JSON.parse(storedStudents).length > 0) {
      try {
        setStudents(JSON.parse(storedStudents));
      } catch (error) {
        console.error('Error loading students:', error);
        setStudents(generateMockStudents());
      }
    } else {
      setStudents(generateMockStudents());
    }
  }, []);

  // Calculate metrics
  const averageCompetency = useMemo(() => {
    return calculateCollegeAverage(students);
  }, [students]);

  // Filter students by skills
  const filteredStudents = useMemo(() => {
    return students.filter(student =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (student.skills && student.skills.some(skill => 
        skill.toLowerCase().includes(searchTerm.toLowerCase())
      ))
    );
  }, [students, searchTerm]);

  // Sort students by competency score
  const sortedStudents = useMemo(() => {
    let result = [...filteredStudents];
    if (sortByScore) {
      result.sort((a, b) => {
        const scoreA = calculateCompetencyScore(a).overall;
        const scoreB = calculateCompetencyScore(b).overall;
        return scoreB - scoreA;
      });
    }
    return result;
  }, [filteredStudents, sortByScore]);

  // Get score badge class
  const getScoreBadge = (score) => {
    if (score >= 85) return 'score-excellent';
    if (score >= 70) return 'score-good';
    return 'score-average';
  };

  // Handle View Report click
  const handleViewReport = (student) => {
    const scores = calculateCompetencyScore(student);
    const studentData = {
      ...student,
      ...scores,
      overallCompetency: scores.overall
    };
    setSelectedStudent(studentData);
    setShowReport(true);
  };

  // Close report and return to dashboard
  const handleCloseReport = () => {
    setShowReport(false);
    setSelectedStudent(null);
  };

  // Show report if selected
  if (showReport && selectedStudent) {
    return (
      <div className="dashboard-container">
        <button className="back-to-dashboard-btn" onClick={handleCloseReport}>
          Back to Dashboard
        </button>
        <StudentReport student={selectedStudent} />
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="header">
        <h1>🧠 Smart Student Competency Analysis</h1>
        <p>AI-Powered Profile Scoring System | Hackathon Command Center</p>
      </div>

      {/* Overview Metrics */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-value">{students.length}</div>
          <div>Total Students Evaluated</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">{averageCompetency}%</div>
          <div>Average Competency Score</div>
        </div>
      </div>

      {/* Controls */}
      <div className="controls">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search by name or skills (e.g., React, Python)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button 
          className="sort-btn"
          onClick={() => setSortByScore(!sortByScore)}
        >
          📊 Sort by Score {sortByScore ? '↓' : '↑'}
        </button>
      </div>

      {/* Student Roster Table */}
      <div className="students-table">
        <div className="table-header">
          <span>ID</span>
          <span>Name</span>
          <span>Academic</span>
          <span>Skills</span>
          <span>Activities</span>
          <span>Competency</span>
          <span>Status</span>
          <span>Action</span>
        </div>

        {sortedStudents.length === 0 ? (
          <div className="no-students">
            No students match your search. Try "React" or "Python"!
          </div>
        ) : (
          sortedStudents.map((student) => {
            const scores = calculateCompetencyScore(student);
            const overallScore = scores.overall;
            const grade = getScoreGrade(overallScore);

            return (
              <div key={student.id} className="table-row">
                <span>#{student.id}</span>
                <span style={{ fontWeight: '600', color: '#f8fafc' }}>
                  {student.name}
                </span>
                <span>{scores.academic.toFixed(1)}%</span>
                <div className="skill-tags">
                  {(student.skills || []).map((skill, idx) => (
                    <span key={idx} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
                <span>{scores.activity.toFixed(1)}%</span>
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                  {overallScore.toFixed(1)}%
                </span>
                <span className={`score-badge ${getScoreBadge(overallScore)}`}>
                  {grade.emoji} {grade.grade}
                </span>
                <button 
                  className="view-report-btn"
                  onClick={() => handleViewReport(student)}
                >
                  View Report
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;[]