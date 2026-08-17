import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard">

      {/* Navbar */}
      <nav className="dashboard-navbar">

        <div className="dashboard-logo">
          <span>AI</span>
          Mock Interview
        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </nav>

      {/* Main */}
      <main className="dashboard-main">

        <div className="welcome-section">

          <div>
            <p className="welcome-label">
              STUDENT DASHBOARD
            </p>

            <h1>
              Welcome, {user?.name || "Student"} 👋
            </h1>

            <p>
              Prepare for your next interview with AI-powered tools.
            </p>
          </div>

        </div>

        {/* Feature Cards */}
        <div className="dashboard-grid">

          <div
            className="dashboard-card"
            onClick={() => navigate("/resume-analyzer")}
          >
            <div className="dashboard-icon">
              📄
            </div>

            <h2>
              Resume Analyzer
            </h2>

            <p>
              Upload your resume and get AI-powered feedback,
              score and improvement suggestions.
            </p>

            <button>
              Analyze Resume →
            </button>
          </div>


          <div
            className="dashboard-card"
            onClick={() => navigate("/mock-interview")}
          >
            <div className="dashboard-icon">
              🎤
            </div>

            <h2>
              AI Mock Interview
            </h2>

            <p>
              Practice realistic interview questions and
              improve your interview performance.
            </p>

            <button>
              Start Interview →
            </button>
          </div>


          <div className="dashboard-card"
            onClick={() => navigate("/skill-gap-analysis")}
          >
            <div className="dashboard-icon">
              📊
            </div>

            <h2>
              Skill Gap Analysis
            </h2>

            <p>
              Find missing skills according to your selected
              job role.
            </p>

            <button>
              View Skills →
            </button>

          </div>


          <div className="dashboard-card"
            onClick={() => navigate("/performance")}
          >  

            <div className="dashboard-icon">
              📈
            </div>

            <h2>
              Performance
            </h2>

            <p>
              Track your interview scores and monitor
              your improvement.
            </p>

            <button>
              View Performance →
            </button>

          </div>

        </div>


        {/* Roadmap */}
        <div className="roadmap-card">

          <div className="roadmap-icon">
            💡
          </div>

          <div>
            <h2>
              Improvement Roadmap
            </h2>

            <p>
              Your personalized learning and interview
              improvement roadmap will appear here.
            </p>
          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;