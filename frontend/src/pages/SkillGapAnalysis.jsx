import React from "react";
import { useNavigate } from "react-router-dom";
import "./SkillGapAnalysis.css";

function SkillGapAnalysis() {
  const navigate = useNavigate();

  const yourSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js"
  ];

  const requiredSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Node.js",
    "MongoDB",
    "Git"
  ];

  const missingSkills = requiredSkills.filter(
    (skill) => !yourSkills.includes(skill)
  );

  const progress = Math.round(
    (yourSkills.length / requiredSkills.length) * 100
  );

  return (
    <div className="skill-gap-page">

      <nav className="skill-navbar">
        <div className="skill-logo">
          <span>AI</span> Skill Gap Analysis
        </div>

        <button
          className="skill-back-btn"
          onClick={() => navigate("/dashboard")}
        >
          ← Dashboard
        </button>
      </nav>

      <main className="skill-container">

        <div className="skill-header">
          <p>AI POWERED</p>
          <h1>Skill Gap Analysis</h1>
          <span>
            Identify the skills you have and the skills
            you need to improve for your target job.
          </span>
        </div>

        <div className="role-card">
          <div>
            <small>Target Job Role</small>
            <h2>Frontend Developer</h2>
          </div>

          <div className="score-box">
            <strong>{progress}%</strong>
            <span>Skill Match</span>
          </div>
        </div>

        <div className="progress-card">

          <div className="progress-title">
            <h2>Your Skill Progress</h2>
            <strong>{progress}%</strong>
          </div>

          <div className="skill-progress">
            <div
              style={{ width: `${progress}%` }}
            />
          </div>

          <p>
            You have {yourSkills.length} out of{" "}
            {requiredSkills.length} recommended skills.
          </p>

        </div>

        <div className="skill-grid">

          <div className="skills-card">

            <div className="card-title">
              <span>✅</span>
              <div>
                <h2>Your Skills</h2>
                <p>Skills currently available</p>
              </div>
            </div>

            <div className="skill-list">
              {yourSkills.map((skill, index) => (
                <span key={index}>
                  ✓ {skill}
                </span>
              ))}
            </div>

          </div>

          <div className="skills-card">

            <div className="card-title">
              <span>⚠️</span>
              <div>
                <h2>Skills to Improve</h2>
                <p>Recommended skills for your role</p>
              </div>
            </div>

            <div className="skill-list missing">
              {missingSkills.map((skill, index) => (
                <span key={index}>
                  + {skill}
                </span>
              ))}
            </div>

          </div>

        </div>

        <div className="recommendation-card">

          <div className="card-title">
            <span>💡</span>

            <div>
              <h2>Improvement Recommendations</h2>
              <p>
                Focus on these skills to improve your
                job readiness.
              </p>
            </div>
          </div>

          <div className="recommendation-list">

            <div>
              <strong>1. Node.js</strong>
              <p>
                Learn backend development and create
                simple REST APIs.
              </p>
            </div>

            <div>
              <strong>2. MongoDB</strong>
              <p>
                Practice storing and retrieving data
                using MongoDB.
              </p>
            </div>

            <div>
              <strong>3. Git</strong>
              <p>
                Learn Git commands and use GitHub
                for project management.
              </p>
            </div>

          </div>

        </div>

        <button
          className="back-dashboard-btn"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>

      </main>

    </div>
  );
}

export default SkillGapAnalysis;