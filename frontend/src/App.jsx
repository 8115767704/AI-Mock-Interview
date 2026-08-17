import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import MockInterview from "./pages/MockInterview";
import SkillGapAnalysis from "./pages/SkillGapAnalysis";
import Performance from "./pages/Performance";

function Home() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">

        <div className="logo">
          <span className="logo-icon">AI</span>
          <span>Mock Interview</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>

          <Link to="/login">
            <button className="login-btn">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="signup-btn">
              Create Account
            </button>
          </Link>
        </div>

      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">

        <div className="hero-content">

          <div className="badge">
            🚀 AI-Powered Interview Preparation
          </div>

          <h1>
            Prepare Smarter.
            <br />
            <span>Interview Better.</span>
          </h1>

          <p>
            Practice interviews with AI, improve your answers,
            analyze your resume, and build confidence for your
            next job interview.
          </p>

          <div className="hero-buttons">

            <Link to="/register">
              <button className="primary-btn">
                Start Mock Interview →
              </button>
            </Link>

            <Link to="/register">
              <button className="secondary-btn">
                Analyze Resume
              </button>
            </Link>

          </div>

        </div>

        {/* AI Interview Card */}
        <div className="hero-card">

          <div className="card-header">

            <div>
              <span className="status-dot"></span>
              AI Interview
            </div>

            <span className="live">
              LIVE
            </span>

          </div>

          <div className="question-box">

            <small>
              INTERVIEW QUESTION
            </small>

            <h3>
              Tell me about yourself and your professional experience.
            </h3>

          </div>

          <div className="answer-box">

            <div className="mic">
              🎤
            </div>

            <div>

              <strong>
                Your AI interview starts here
              </strong>

              <p>
                Speak naturally and receive instant feedback.
              </p>

            </div>

          </div>

          <div className="score-row">

            <div>
              <small>
                Confidence
              </small>

              <strong>
                92%
              </strong>
            </div>

            <div>
              <small>
                Communication
              </small>

              <strong>
                88%
              </strong>
            </div>

            <div>
              <small>
                Overall
              </small>

              <strong>
                90%
              </strong>
            </div>

          </div>

        </div>

      </section>

      {/* Features Section */}
      <section
        className="features-section"
        id="features"
      >

        <div className="section-title">

          <span>
            POWERFUL FEATURES
          </span>

          <h2>
            Everything you need to ace your interview
          </h2>

          <p>
            One platform to practice, analyze, and improve
            your interview performance.
          </p>

        </div>

        <div className="feature-grid">

          <div className="feature-card">

            <div className="feature-icon">
              🤖
            </div>

            <h3>
              AI Mock Interview
            </h3>

            <p>
              Practice realistic interview questions with
              an AI interviewer.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              📄
            </div>

            <h3>
              Resume Analyzer
            </h3>

            <p>
              Upload your resume and get AI-powered
              improvement suggestions.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              📊
            </div>

            <h3>
              Performance Analysis
            </h3>

            <p>
              Get feedback on communication, confidence,
              and interview performance.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              💡
            </div>

            <h3>
              Personalized Feedback
            </h3>

            <p>
              Identify weaknesses and receive suggestions
              to improve.
            </p>

          </div>

        </div>

      </section>

      {/* CTA Section */}
      <section
        className="cta-section"
        id="about"
      >

        <h2>
          Ready to improve your interview skills?
        </h2>

        <p>
          Start practicing today and become more confident
          in your next interview.
        </p>

        <Link to="/register">

          <button className="primary-btn">
            Get Started →
          </button>

        </Link>

      </section>

      {/* Footer */}
      <footer>

        <div className="logo">

          <span className="logo-icon">
            AI
          </span>

          <span>
            Mock Interview
          </span>

        </div>

        <p>
          © 2026 AI Mock Interview. All rights reserved.
        </p>

      </footer>

    </div>
  );
}


function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Register */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={<Login />}
        />
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
        <Route
          path="/resume-analyzer"
          element={<ResumeAnalyzer />}
        />
        <Route
          path="/mock-interview"
          element={<MockInterview />}
        />
        <Route
          path="/skill-gap-analysis"
          element={<SkillGapAnalysis />}
        />
        <Route
          path="/performance"
          element={<Performance />}
        />

      </Routes>

    </BrowserRouter>
  );
}


export default App;