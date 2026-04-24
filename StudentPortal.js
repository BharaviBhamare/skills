import React, { useState } from 'react';
import { calculateCompetencyScore, getScoreGrade } from './utils/ScoringAlgorithm';
import './StudentPortal.css';

const StudentPortal = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitMessage, setSubmitMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    cgpa: '',
    semesterMarks: '',
    tenthGrade: '',
    twelfthGrade: '',
    skills: [],
    newSkill: '',
    hackathons: '',
    certifications: '',
    extracurriculars: ''
  });

  const totalSteps = 3;

  const handleAcademicChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addSkill = () => {
    if (formData.newSkill.trim()) {
      setFormData({
        ...formData,
        skills: [...formData.skills, formData.newSkill.trim()],
        newSkill: ''
      });
    }
  };

  const removeSkill = (index) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((_, i) => i !== index)
    });
  };

  const handleSkillInput = (e) => {
    setFormData({ ...formData, newSkill: e.target.value });
  };

  const handleActivityChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setCurrentStep(currentStep + 1);
  const prevStep = () => setCurrentStep(currentStep - 1);

  const submitForm = () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Please fill in your name and email!');
      return;
    }
    if (!formData.cgpa) {
      alert('Please enter your CGPA!');
      return;
    }
    if (formData.skills.length === 0) {
      alert('Please add at least one skill!');
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      cgpa: parseFloat(formData.cgpa),
      semesterMarks: formData.semesterMarks ? parseInt(formData.semesterMarks) : 0,
      tenthGrade: formData.tenthGrade ? parseInt(formData.tenthGrade) : 0,
      twelfthGrade: formData.twelfthGrade ? parseInt(formData.twelfthGrade) : 0,
      skills: formData.skills,
      hackathons: formData.hackathons,
      certifications: formData.certifications,
      extracurriculars: formData.extracurriculars,
      submittedAt: new Date().toLocaleString()
    };

    const scores = calculateCompetencyScore(newStudent);
    newStudent.scores = scores;

    const existingStudents = localStorage.getItem('submittedStudents');
    const students = existingStudents ? JSON.parse(existingStudents) : [];
    students.push(newStudent);
    localStorage.setItem('submittedStudents', JSON.stringify(students));

    const grade = getScoreGrade(scores.overall);
    setSubmitMessage(
      `Success! Your profile has been submitted.\n\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Overall Competency: ${scores.overall}% ${grade.emoji}\n` +
      `Grade: ${grade.grade}\n` +
      `Academic: ${scores.academic}% | Skills: ${scores.skills}% | Activities: ${scores.activity}%\n\n` +
      `${grade.recommendation}\n\n` +
      `Your data is now visible in the Admin Dashboard!`
    );

    setTimeout(() => {
      setCurrentStep(1);
      setFormData({
        name: '',
        email: '',
        cgpa: '',
        semesterMarks: '',
        tenthGrade: '',
        twelfthGrade: '',
        skills: [],
        newSkill: '',
        hackathons: '',
        certifications: '',
        extracurriculars: ''
      });
      setSubmitMessage('');
    }, 3000);
  };

  const renderStep1 = () => (
    <div className="step-content">
      <h2 className="step-title">Personal Information</h2>
      <p className="step-subtitle">Tell us about yourself</p>

      <div className="input-group">
        <label>Full Name <span className="required">*</span></label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleAcademicChange}
          placeholder="e.g., John Doe"
          className="input-field"
          required
        />
      </div>

      <div className="input-group">
        <label>Email Address <span className="required">*</span></label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleAcademicChange}
          placeholder="e.g., john@student.edu"
          className="input-field"
          required
        />
      </div>
      
      <h2 className="step-title">Academic Excellence</h2>
      <p className="step-subtitle">Tell us about your academic journey</p>
      
      <div className="input-group">
        <label>Current CGPA <span className="required">*</span></label>
        <input
          type="number"
          name="cgpa"
          value={formData.cgpa}
          onChange={handleAcademicChange}
          placeholder="e.g., 8.75"
          step="0.01"
          max="10"
          className="input-field"
          required
        />
      </div>

      <div className="input-group">
        <label>Semester Marks (Latest)</label>
        <input
          type="number"
          name="semesterMarks"
          value={formData.semesterMarks}
          onChange={handleAcademicChange}
          placeholder="e.g., 85"
          className="input-field"
        />
      </div>

      <div className="grid-2">
        <div className="input-group">
          <label>10th Grade %</label>
          <input
            type="number"
            name="tenthGrade"
            value={formData.tenthGrade}
            onChange={handleAcademicChange}
            placeholder="e.g., 92"
            className="input-field"
          />
        </div>
        <div className="input-group">
          <label>12th Grade %</label>
          <input
            type="number"
            name="twelfthGrade"
            value={formData.twelfthGrade}
            onChange={handleAcademicChange}
            placeholder="e.g., 88"
            className="input-field"
          />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="step-content">
      <h2 className="step-title">Technical Skills</h2>
      <p className="step-subtitle">Showcase your technical expertise (Industry skills receive bonus points!)</p>
      
      <div className="skills-section">
        <div className="skill-input-group">
          <input
            type="text"
            value={formData.newSkill}
            onChange={handleSkillInput}
            placeholder="e.g., React, Python, Docker, AWS..."
            className="input-field skill-input"
          />
          <button 
            type="button" 
            onClick={addSkill}
            className="add-skill-btn"
            disabled={!formData.newSkill.trim()}
          >
            Add Skill
          </button>
        </div>

        <div className="skills-tags">
          {formData.skills.map((skill, index) => (
            <span key={index} className="skill-tag">
              {skill}
              <button
                type="button"
                onClick={() => removeSkill(index)}
                className="remove-tag"
              >
                x
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="step-content">
      <h2 className="step-title">Achievements & Activities</h2>
      <p className="step-subtitle">Highlight your accomplishments</p>
      
      <div className="input-group">
        <label>Hackathons & Competitions</label>
        <textarea
          name="hackathons"
          value={formData.hackathons}
          onChange={handleActivityChange}
          placeholder="e.g., Winner - Hackathon XYZ 2024, Top 10 - CodeFest..."
          className="input-field textarea"
          rows="3"
        />
      </div>

      <div className="input-group">
        <label>Certifications</label>
        <textarea
          name="certifications"
          value={formData.certifications}
          onChange={handleActivityChange}
          placeholder="e.g., AWS Certified Developer, Google Data Analytics..."
          className="input-field textarea"
          rows="3"
        />
      </div>

      <div className="input-group">
        <label>Extracurricular Activities</label>
        <textarea
          name="extracurriculars"
          value={formData.extracurriculars}
          onChange={handleActivityChange}
          placeholder="e.g., President - Coding Club, Volunteer - TechFest..."
          className="input-field textarea"
          rows="3"
        />
      </div>
    </div>
  );

  return (
    <div className="portal-container">
      {submitMessage && (
        <div className="success-message">
          {submitMessage.split('\n').map((line, index) => (
            <div key={index}>{line}</div>
          ))}
        </div>
      )}

      <div className="portal-card">
        <div className="progress-container">
          <div className="progress-bar">
            {Array.from({ length: totalSteps }, (_, i) => (
              <div
                key={i}
                className={`progress-step ${currentStep > i + 1 ? 'completed' : ''} ${
                  currentStep === i + 1 ? 'active' : ''
                }`}
              >
                <div className="step-circle">{i + 1}</div>
                <span className="step-label">
                  {['Profile', 'Skills', 'Achievements'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="form-container">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
        </div>

        <div className="nav-buttons">
          {currentStep > 1 && (
            <button
              type="button"
              onClick={prevStep}
              className="nav-btn back-btn"
            >
              Previous
            </button>
          )}
          
          {currentStep < totalSteps ? (
            <button
              type="button"
              onClick={nextStep}
              className="nav-btn next-btn"
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              onClick={submitForm}
              className="nav-btn submit-btn"
            >
              Submit Application
            </button>
          )}
        </div>

        <div className="step-indicator">
          Step {currentStep} of {totalSteps}
        </div>
      </div>
    </div>
  );
};

export default StudentPortal;
