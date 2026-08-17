import { useNavigate } from "react-router-dom";
import "./Performance.css";

function Performance() {
  const navigate = useNavigate();

  // Get latest mock interview result
  const savedResult = JSON.parse(
    localStorage.getItem("mockInterviewResult") || "null"
  );

  // Get total completed interviews
  const completedInterviews = Number(
    localStorage.getItem("completedInterviews") || 0
  );

  // Use real result if available, otherwise show starting values
  const performanceData = savedResult
    ? {
        overall: Number(savedResult.overall) || 0,
        technical: Number(savedResult.technical) || 0,
        communication: Number(savedResult.communication) || 0,
        answerQuality: Number(savedResult.answerQuality) || 0,
        interviews: completedInterviews,
        jobRole: savedResult.jobRole || "Software Developer",
        experience: savedResult.experience || "Fresher",
      }
    : {
        overall: 0,
        technical: 0,
        communication: 0,
        answerQuality: 0,
        interviews: 0,
        jobRole: "Not selected",
        experience: "Not selected",
      };

  const getPerformance = (score) => {
    if (score >= 80) return "Excellent";
    if (score >= 65) return "Good";
    if (score >= 45) return "Average";
    return "Needs Improvement";
  };

  const getTechnicalMessage = () => {
    if (performanceData.technical >= 80) {
      return "Your technical knowledge is strong for the selected role.";
    }

    if (performanceData.technical >= 60) {
      return "Your technical knowledge is good but can be improved with more practice.";
    }

    return "Focus on revising important technical concepts.";
  };

  const getCommunicationMessage = () => {
    if (performanceData.communication >= 80) {
      return "You communicate your answers clearly and consistently.";
    }

    if (performanceData.communication >= 60) {
      return "Your communication is good. Practice speaking with more confidence.";
    }

    return "Practice giving clear and structured answers.";
  };

  const getAnswerQualityMessage = () => {
    if (performanceData.answerQuality >= 80) {
      return "Your answers contain good explanations and useful details.";
    }

    if (performanceData.answerQuality >= 60) {
      return "Try adding examples and explanations to your answers.";
    }

    return "Avoid very short answers and explain your concepts in more detail.";
  };

  return (
    <div className="performance-page">

      {/* Navbar */}
      <nav className="performance-navbar">

        <div className="performance-logo">
          <span>AI</span>
          Performance
        </div>

        <button
          className="performance-back-btn"
          onClick={() => navigate("/dashboard")}
        >
          ← Dashboard
        </button>

      </nav>

      <main className="performance-container">

        {/* Header */}
        <div className="performance-header">

          <p>INTERVIEW ANALYTICS</p>

          <h1>Your Performance</h1>

          <span>
            Track your interview performance and identify areas
            for improvement.
          </span>

        </div>

        {/* Selected Role */}
        {savedResult && (
          <div
            style={{
              textAlign: "center",
              marginBottom: "25px",
              color: "#64748b",
              fontSize: "15px",
            }}
          >
            <strong>{performanceData.jobRole}</strong>
            {" • "}
            {performanceData.experience}
          </div>
        )}

        {/* Overall Score */}
        <div className="overall-performance-card">

          <div className="overall-score">
            <strong>{performanceData.overall}</strong>
            <span>/100</span>
          </div>

          <div className="overall-info">

            <p>OVERALL PERFORMANCE</p>

            <h2>
              {getPerformance(performanceData.overall)}
            </h2>

            <span>
              {savedResult
                ? "Your latest mock interview performance is shown below."
                : "Complete a mock interview to see your performance."}
            </span>

          </div>

        </div>

        {/* Score Cards */}
        <div className="performance-score-grid">

          {/* Technical */}
          <div className="performance-score-card">

            <div className="performance-card-icon">
              💻
            </div>

            <p>Technical</p>

            <strong>
              {performanceData.technical}%
            </strong>

            <div className="performance-progress">
              <div
                style={{
                  width: `${performanceData.technical}%`,
                }}
              />
            </div>

          </div>

          {/* Communication */}
          <div className="performance-score-card">

            <div className="performance-card-icon">
              🗣️
            </div>

            <p>Communication</p>

            <strong>
              {performanceData.communication}%
            </strong>

            <div className="performance-progress">
              <div
                style={{
                  width: `${performanceData.communication}%`,
                }}
              />
            </div>

          </div>

          {/* Answer Quality */}
          <div className="performance-score-card">

            <div className="performance-card-icon">
              🧠
            </div>

            <p>Answer Quality</p>

            <strong>
              {performanceData.answerQuality}%
            </strong>

            <div className="performance-progress">
              <div
                style={{
                  width: `${performanceData.answerQuality}%`,
                }}
              />
            </div>

          </div>

          {/* Interviews */}
          <div className="performance-score-card">

            <div className="performance-card-icon">
              🎯
            </div>

            <p>Interviews</p>

            <strong>
              {performanceData.interviews}
            </strong>

            <span className="interview-label">
              Completed
            </span>

          </div>

        </div>

        {/* Performance Summary */}
        <div className="performance-summary-card">

          <div className="performance-section-title">

            <span>📊</span>

            <div>
              <h2>Performance Summary</h2>

              <p>
                A quick overview of your interview progress.
              </p>
            </div>

          </div>

          <div className="summary-list">

            <div className="summary-item">

              <span>🏆</span>

              <div>

                <strong>Overall Performance</strong>

                <p>
                  Your overall interview score is{" "}
                  {performanceData.overall}/100.
                </p>

              </div>

            </div>

            <div className="summary-item">

              <span>💻</span>

              <div>

                <strong>Technical Skills</strong>

                <p>
                  {getTechnicalMessage()}
                </p>

              </div>

            </div>

            <div className="summary-item">

              <span>🗣️</span>

              <div>

                <strong>Communication</strong>

                <p>
                  {getCommunicationMessage()}
                </p>

              </div>

            </div>

            <div className="summary-item">

              <span>🧠</span>

              <div>

                <strong>Answer Quality</strong>

                <p>
                  {getAnswerQualityMessage()}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Improvement */}
        <div className="performance-improvement-card">

          <div className="performance-section-title">

            <span>💡</span>

            <div>

              <h2>Recommended Improvements</h2>

              <p>
                Focus on these areas to improve your score.
              </p>

            </div>

          </div>

          <div className="improvement-grid">

            <div className="improvement-item">

              <span>1</span>

              <div>

                <h3>
                  Practice Technical Questions
                </h3>

                <p>
                  Revise important concepts related to your
                  selected job role.
                </p>

              </div>

            </div>

            <div className="improvement-item">

              <span>2</span>

              <div>

                <h3>
                  Improve Communication
                </h3>

                <p>
                  Give clear, structured and confident answers.
                </p>

              </div>

            </div>

            <div className="improvement-item">

              <span>3</span>

              <div>

                <h3>
                  Practice More Interviews
                </h3>

                <p>
                  Take regular mock interviews and compare
                  your performance.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Actions */}
        <div className="performance-actions">

          <button
            onClick={() => navigate("/mock-interview")}
            className="start-performance-btn"
          >
            🎤 Take Mock Interview
          </button>

          <button
            onClick={() => navigate("/skill-gap-analysis")}
            className="skill-performance-btn"
          >
            📊 View Skill Gap
          </button>

        </div>

      </main>

    </div>
  );
}

export default Performance;
