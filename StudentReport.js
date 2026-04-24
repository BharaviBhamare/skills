import React from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { getScoreGrade, calculateCollegeAverage } from './utils/ScoringAlgorithm';
import './StudentReport.css';

const StudentReport = ({ student }) => {
  if (!student) return <div>No student data available</div>;

  const collegeAverage = 72;
  const grade = getScoreGrade(student.overall || student.overallCompetency);

  // Prepare chart data
  const radarData = [
    { category: 'Academics', score: student.academic, fullMark: 100 },
    { category: 'Skills', score: student.skills, fullMark: 100 },
    { category: 'Activities', score: student.activity, fullMark: 100 }
  ];

  const barData = [
    { name: 'Student', score: student.overall || student.overallCompetency },
    { name: 'College Avg', score: collegeAverage }
  ];

  const pieData = [
    { name: 'Academic (50%)', value: 50 },
    { name: 'Skills (30%)', value: 30 },
    { name: 'Activities (20%)', value: 20 }
  ];

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899'];

  return (
    <div className="report-container">
      {/* Header Section */}
      <div className="report-header">
        <div className="student-info">
          <h1>{student.name}</h1>
          <p className="email">{student.email}</p>
          <div className="score-display">
            <div className="big-score">{(student.overall || student.overallCompetency).toFixed(1)}</div>
            <div className="score-label">
              /100 Competency Score
              <div className={`grade-badge ${grade.grade.toLowerCase().replace(/\s+/g, '-')}`}>
                {grade.emoji} {grade.grade}
              </div>
            </div>
            <p className="recommendation">{grade.recommendation}</p>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="key-metrics">
        <div className="metric-item academic">
          <div className="metric-label">Academic Score</div>
          <div className="metric-value">{student.academic?.toFixed(1) || 0}%</div>
          <div className="metric-bar">
            <div className="bar-fill" style={{ width: `${student.academic || 0}%` }}></div>
          </div>
        </div>
        <div className="metric-item skills">
          <div className="metric-label">Skills Score</div>
          <div className="metric-value">{student.skills?.toFixed(1) || 0}%</div>
          <div className="metric-bar">
            <div className="bar-fill" style={{ width: `${student.skills || 0}%` }}></div>
          </div>
        </div>
        <div className="metric-item activity">
          <div className="metric-label">Activity Score</div>
          <div className="metric-value">{student.activity?.toFixed(1) || 0}%</div>
          <div className="metric-bar">
            <div className="bar-fill" style={{ width: `${student.activity || 0}%` }}></div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        {/* Radar Chart */}
        <div className="chart-card">
          <h3>Competency Balance</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid radialLines={false} stroke="#e5e7eb" />
                <PolarAngleAxis 
                  dataKey="category" 
                  tick={{ fill: '#374151', fontSize: 12 }}
                />
                <Radar 
                  name="Score" 
                  dataKey="score" 
                  stroke={grade.color} 
                  fill={grade.color} 
                  fillOpacity={0.3}
                  strokeWidth={3}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: `2px solid ${grade.color}`,
                    borderRadius: '8px',
                    color: '#f3f4f6'
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart - Comparison */}
        <div className="chart-card">
          <h3>vs College Average</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fill: '#374151' }} />
                <YAxis tick={{ fill: '#374151' }} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: '2px solid #3b82f6',
                    borderRadius: '8px',
                    color: '#f3f4f6'
                  }}
                />
                <Bar 
                  dataKey="score" 
                  fill={grade.color} 
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart - Weight Distribution */}
        <div className="chart-card">
          <h3>Scoring Weight Distribution</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: '2px solid #3b82f6',
                    borderRadius: '8px',
                    color: '#f3f4f6'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Breakdown */}
      <div className="breakdown-section">
        <h3>Detailed Breakdown</h3>
        
        {/* Academic Details */}
        <div className="breakdown-card">
          <h4>Academic Performance</h4>
          {student.cgpa && <p>CGPA: {student.cgpa}/10</p>}
          {student.semesterMarks && <p>Latest Semester Marks: {student.semesterMarks}%</p>}
          {student.tenthGrade && <p>10th Grade: {student.tenthGrade}%</p>}
          {student.twelfthGrade && <p>12th Grade: {student.twelfthGrade}%</p>}
        </div>

        {/* Skills */}
        {student.skills && student.skills.length > 0 && (
          <div className="breakdown-card">
            <h4>Technical Skills ({student.skills.length} skills)</h4>
            <div className="skills-list">
              {student.skills.map((skill, idx) => (
                <span key={idx} className="skill-badge">{skill}</span>
              ))}
            </div>
          </div>
        )}

        {/* Activities */}
        {(student.hackathons || student.certifications || student.extracurriculars) && (
          <div className="breakdown-card">
            <h4>Achievements & Activities</h4>
            {student.hackathons && (
              <p><strong>Hackathons:</strong> {student.hackathons}</p>
            )}
            {student.certifications && (
              <p><strong>Certifications:</strong> {student.certifications}</p>
            )}
            {student.extracurriculars && (
              <p><strong>Extracurriculars:</strong> {student.extracurriculars}</p>
            )}
          </div>
        )}
      </div>

      {/* Recommendations */}
      <div className="recommendations-section">
        <h3>Recommendations</h3>
        {student.overall >= 85 ? (
          <div className="recommendation-box excellent">
            <p>Excellent candidate! Ready for premium placement opportunities.</p>
            <ul>
              <li>Apply to top-tier companies</li>
              <li>Consider internships at FAANG companies</li>
              <li>Explore leadership roles in projects</li>
            </ul>
          </div>
        ) : student.overall >= 70 ? (
          <div className="recommendation-box good">
            <p>Good foundation! Focus on specialization.</p>
            <ul>
              <li>Develop expertise in 1-2 specialized areas</li>
              <li>Participate in more hackathons</li>
              <li>Pursue relevant certifications</li>
            </ul>
          </div>
        ) : student.overall >= 60 ? (
          <div className="recommendation-box average">
            <p>Time to level up! Focused growth will help.</p>
            <ul>
              <li>Build a comprehensive project portfolio</li>
              <li>Learn high-demand skills (React, Python, AWS)</li>
              <li>Increase participation in competitions</li>
            </ul>
          </div>
        ) : (
          <div className="recommendation-box needs-work">
            <p>Significant room for improvement. Take action now!</p>
            <ul>
              <li>Focus on core skill development</li>
              <li>Improve academic performance</li>
              <li>Engage in hands-on projects and competitions</li>
            </ul>
          )}
        </div>
      </div>

      {/* Scoring Formula Info */}
      <div className="formula-info">
        <h4>How Your Score Was Calculated</h4>
        <div className="formula-box">
          <p><strong>Overall Score Formula:</strong></p>
          <code>(Academic × 0.50) + (Skills × 0.30) + (Activities × 0.20) = Score</code>
          <p className="formula-explanation">
            Your score is computed using a weighted combination of your academic performance (50%),
            technical skills (30%), and extracurricular activities & achievements (20%).
            This ensures a balanced evaluation of your readiness for placement.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentReport;
