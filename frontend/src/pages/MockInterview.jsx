import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./MockInterview.css";

function MockInterview() {
  const navigate = useNavigate();

  const [jobRole, setJobRole] = useState("Frontend Developer");
  const [experience, setExperience] = useState("Fresher");
  const [interviewMode, setInterviewMode] = useState("text");

  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [isListening, setIsListening] = useState(false);

  const questionBank = {
    "Frontend Developer": {
      Fresher: [
        "What is HTML and why is it used?",
        "What is the difference between CSS Flexbox and Grid?",
        "What is JavaScript and what are its main features?",
        "What is React and why is it commonly used?",
        "What is the difference between props and state in React?",
      ],
      "0-2 Years": [
        "Explain the difference between controlled and uncontrolled components in React.",
        "What are React hooks and why are they useful?",
        "How would you improve the performance of a React application?",
        "Explain REST API integration in a frontend application.",
        "How do you handle authentication in a React application?",
      ],
      "2-5 Years": [
        "How would you design a scalable React application?",
        "How would you optimize a React application with performance issues?",
        "Explain caching and optimization techniques for frontend applications.",
        "How would you manage state in a large React application?",
        "How would you design a secure frontend authentication flow?",
      ],
      "5+ Years": [
        "How would you architect a large-scale frontend application?",
        "How would you establish frontend performance standards for a team?",
        "Explain your approach to frontend system design.",
        "How would you handle micro-frontends in a large organization?",
        "How do you review and improve frontend architecture?",
      ],
    },

    "Backend Developer": {
      Fresher: [
        "What is a backend server and what is its role?",
        "What is a REST API?",
        "What is the difference between SQL and NoSQL databases?",
        "What is authentication and authorization?",
        "What is Node.js and why is it used?",
      ],
      "0-2 Years": [
        "Explain middleware in Node.js and Express.",
        "How does JWT authentication work?",
        "How would you design a REST API?",
        "What is database indexing and why is it important?",
        "How do you handle errors in a backend application?",
      ],
      "2-5 Years": [
        "How would you design a scalable backend system?",
        "How would you optimize a slow database query?",
        "Explain caching and when you would use it.",
        "How would you secure a REST API?",
        "How would you handle high traffic in a backend application?",
      ],
      "5+ Years": [
        "How would you design a highly scalable backend architecture?",
        "Explain your approach to distributed systems.",
        "How would you design fault tolerance in a backend system?",
        "How would you handle database scaling?",
        "How would you design an API for millions of users?",
      ],
    },

    "Full Stack Developer": {
      Fresher: [
        "Explain the difference between frontend and backend development.",
        "What is the role of an API in a web application?",
        "What is React and why is it useful?",
        "What is a database and why is it required?",
        "Explain the basic flow of a full-stack web application.",
      ],
      "0-2 Years": [
        "Explain how frontend and backend communicate.",
        "How would you implement authentication in a full-stack application?",
        "Explain REST API integration between React and Node.js.",
        "How would you structure a full-stack project?",
        "How do you handle errors across frontend and backend?",
      ],
      "2-5 Years": [
        "How would you design a scalable full-stack application?",
        "How would you optimize both frontend and backend performance?",
        "Explain your approach to API security.",
        "How would you design database architecture for a growing application?",
        "How would you deploy a full-stack application?",
      ],
      "5+ Years": [
        "How would you architect a large-scale full-stack platform?",
        "How would you handle scalability across frontend and backend?",
        "Explain your approach to full-stack system design.",
        "How would you design a highly available web application?",
        "How would you make architectural decisions for a large development team?",
      ],
    },

    "Java Developer": {
      Fresher: [
        "What is Java and what are its main features?",
        "Explain the four pillars of Object-Oriented Programming.",
        "What is the difference between JDK, JRE and JVM?",
        "What is exception handling in Java?",
        "What is the difference between Array and ArrayList?",
      ],
      "0-2 Years": [
        "Explain Java Collections Framework.",
        "What is multithreading in Java?",
        "Explain the difference between interface and abstract class.",
        "What is Spring Boot?",
        "How does REST API development work in Spring Boot?",
      ],
      "2-5 Years": [
        "How would you optimize a Java application?",
        "Explain dependency injection in Spring Boot.",
        "How would you design a REST API using Spring Boot?",
        "Explain transaction management in Spring.",
        "How would you handle performance issues in a Java application?",
      ],
      "5+ Years": [
        "How would you architect a large Java application?",
        "How would you design microservices using Spring Boot?",
        "How would you handle scalability in a Java backend?",
        "Explain your approach to distributed transactions.",
        "How would you improve reliability in a large Java system?",
      ],
    },

    "Python Developer": {
      Fresher: [
        "What is Python and why is it popular?",
        "What are lists, tuples and dictionaries in Python?",
        "What is the difference between a list and tuple?",
        "What are Python functions?",
        "What is exception handling in Python?",
      ],
      "0-2 Years": [
        "Explain Python decorators.",
        "What are Python modules and packages?",
        "How do you connect Python with a database?",
        "What is Flask or Django?",
        "How would you create a REST API using Python?",
      ],
      "2-5 Years": [
        "How would you optimize a Python application?",
        "Explain asynchronous programming in Python.",
        "How would you design a scalable Python API?",
        "How do you handle background tasks in Python?",
        "How would you improve database performance in a Python application?",
      ],
      "5+ Years": [
        "How would you architect a large Python application?",
        "How would you design scalable Python services?",
        "How would you handle high-volume API traffic?",
        "Explain your approach to Python system design.",
        "How would you improve reliability of Python services?",
      ],
    },

    "Software Developer": {
      Fresher: [
        "What is software development?",
        "Explain the Software Development Life Cycle.",
        "What programming languages do you know?",
        "What is version control and why is Git used?",
        "Explain a project that you have worked on.",
      ],
      "0-2 Years": [
        "Explain the Software Development Life Cycle.",
        "How do you debug a software application?",
        "What is Git and how do you use it?",
        "How do you write maintainable code?",
        "Explain a challenging project problem you solved.",
      ],
      "2-5 Years": [
        "How do you design maintainable software?",
        "How do you approach debugging complex issues?",
        "Explain your approach to code review.",
        "How would you improve an existing application's architecture?",
        "How do you handle technical debt?",
      ],
      "5+ Years": [
        "How would you design a large software system?",
        "How do you make architectural decisions?",
        "How would you lead a software engineering project?",
        "How do you manage technical debt in a large system?",
        "How would you improve engineering team productivity?",
      ],
    },

    "Web Developer": {
      Fresher: [
        "What is HTML?",
        "What is CSS?",
        "What is JavaScript?",
        "What is responsive web design?",
        "What is the difference between frontend and backend?",
      ],
      "0-2 Years": [
        "Explain responsive web design.",
        "How do JavaScript events work?",
        "What is DOM manipulation?",
        "How do you consume an API from a website?",
        "How do you improve website performance?",
      ],
      "2-5 Years": [
        "How would you optimize a slow website?",
        "How would you design a reusable web component?",
        "Explain web security best practices.",
        "How would you handle API failures in a web application?",
        "How would you improve website accessibility?",
      ],
      "5+ Years": [
        "How would you architect a large web platform?",
        "How would you improve web performance at scale?",
        "How would you design a secure web architecture?",
        "How would you handle millions of web users?",
        "How would you establish frontend and backend standards?",
      ],
    },
  };

  const questions =
    questionBank[jobRole]?.[experience] ||
    questionBank["Software Developer"]["Fresher"];

  /* =========================
     START INTERVIEW
  ========================= */

  const startInterview = () => {
    setStarted(true);
    setCurrentQuestion(0);
    setAnswers([]);
    setCurrentAnswer("");
    setFinished(false);
    setScore(0);
    setIsListening(false);
  };

  /* =========================
     SPEAK QUESTION
  ========================= */

  const speakQuestion = () => {
    if (!window.speechSynthesis) {
      alert("Voice feature is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
      questions[currentQuestion]
    );

    speech.lang = "en-US";
    speech.rate = 0.9;

    window.speechSynthesis.speak(speech);
  };

  /* =========================
     VOICE ANSWER
  ========================= */

  const startVoiceAnswer = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Voice recognition is not supported. Please use Google Chrome."
      );
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;

    setIsListening(true);

    recognition.onresult = (event) => {
      const transcript =
        event.results[0][0].transcript;

      setCurrentAnswer((previous) => {
        if (previous.trim()) {
          return `${previous} ${transcript}`;
        }

        return transcript;
      });
    };

    recognition.onerror = (event) => {
      console.error(
        "Speech recognition error:",
        event.error
      );

      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  /* =========================
     SCORE CALCULATION
  ========================= */

  const calculateScore = (allAnswers) => {
    let total = 0;

    allAnswers.forEach((answer) => {
      const length = answer.trim().length;

      if (length >= 100) {
        total += 20;
      } else if (length >= 60) {
        total += 17;
      } else if (length >= 30) {
        total += 14;
      } else if (length >= 10) {
        total += 9;
      } else if (length > 0) {
        total += 5;
      }
    });

    return Math.min(
      100,
      Math.round(total / questions.length)
    );
  };

  /* =========================
     TECHNICAL SCORE
  ========================= */

  const calculateTechnicalScore = (overallScore) => {
    return Math.max(
      20,
      Math.min(
        100,
        Math.round(overallScore * 0.9 + 10)
      )
    );
  };

  /* =========================
     COMMUNICATION SCORE
  ========================= */

  const calculateCommunicationScore = (allAnswers) => {
    const answered = allAnswers.filter(
      (answer) => answer.trim().length > 10
    ).length;

    return Math.min(
      100,
      Math.round(
        (answered / questions.length) * 100
      )
    );
  };

  /* =========================
     ANSWER QUALITY
  ========================= */

  const calculateAnswerQuality = (allAnswers) => {
    const totalLength = allAnswers.reduce(
      (sum, answer) =>
        sum + answer.trim().length,
      0
    );

    const average =
      totalLength / questions.length;

    if (average >= 100) return 90;
    if (average >= 70) return 80;
    if (average >= 40) return 65;
    if (average >= 15) return 45;

    return 25;
  };

  /* =========================
     SAVE ANSWER
  ========================= */

  const saveAnswer = () => {
    const updatedAnswers = [
      ...answers,
      currentAnswer.trim(),
    ];

    setAnswers(updatedAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setCurrentAnswer("");
      setIsListening(false);

      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    /* =========================
       FINAL RESULT
    ========================= */

    const calculatedScore =
      calculateScore(updatedAnswers);

    const technical =
      calculateTechnicalScore(calculatedScore);

    const communication =
      calculateCommunicationScore(updatedAnswers);

    const answerQuality =
      calculateAnswerQuality(updatedAnswers);

    /* =========================
       SAVE RESULT FOR
       PERFORMANCE PAGE
    ========================= */

    const resultData = {
      overall: calculatedScore,
      technical,
      communication,
      answerQuality,
      jobRole,
      experience,
      interviewMode,
      answers: updatedAnswers,
      totalQuestions: questions.length,
      completedAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "mockInterviewResult",
      JSON.stringify(resultData)
    );

    /* =========================
       INTERVIEW COUNT
    ========================= */

    const previousInterviews = Number(
      localStorage.getItem("completedInterviews") || 0
    );

    localStorage.setItem(
      "completedInterviews",
      String(previousInterviews + 1)
    );

    setScore(calculatedScore);
    setFinished(true);
    setIsListening(false);
  };

  /* =========================
     RESTART INTERVIEW
  ========================= */

  const restartInterview = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    setStarted(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setCurrentAnswer("");
    setFinished(false);
    setScore(0);
    setIsListening(false);
  };

  /* =========================
     PERFORMANCE
  ========================= */

  const getPerformance = () => {
    if (score >= 80) return "Excellent";
    if (score >= 65) return "Good";
    if (score >= 45) return "Average";
    return "Needs Improvement";
  };

  /* =========================
     COMMUNICATION RESULT
  ========================= */

  const getCommunicationScore = () => {
    return calculateCommunicationScore(answers);
  };

  /* =========================
     ANSWER QUALITY RESULT
  ========================= */

  const getAnswerQuality = () => {
    return calculateAnswerQuality(answers);
  };

  /* =========================
     TECHNICAL RESULT
  ========================= */

  const getTechnicalScore = () => {
    return calculateTechnicalScore(score);
  };

  /* =========================
     STRENGTHS
  ========================= */

  const getStrengths = () => {
    const strengths = [];

    if (score >= 70) {
      strengths.push(
        "Good overall interview performance"
      );
    }

    if (getCommunicationScore() >= 70) {
      strengths.push(
        "Consistent answer participation"
      );
    }

    if (getAnswerQuality() >= 70) {
      strengths.push(
        "Answers contain useful explanations"
      );
    }

    if (strengths.length === 0) {
      strengths.push(
        "Completed the interview practice"
      );
    }

    strengths.push(
      `Prepared for ${jobRole} questions`
    );

    return strengths;
  };

  /* =========================
     WEAK AREAS
  ========================= */

  const getWeakAreas = () => {
    const weakAreas = [];

    if (score < 60) {
      weakAreas.push(
        "Improve technical concept clarity"
      );
    }

    if (getCommunicationScore() < 70) {
      weakAreas.push(
        "Practice answering questions consistently"
      );
    }

    if (getAnswerQuality() < 70) {
      weakAreas.push(
        "Give more detailed and structured answers"
      );
    }

    if (weakAreas.length === 0) {
      weakAreas.push(
        "Continue practicing advanced interview questions"
      );
    }

    return weakAreas;
  };

  /* =========================
     RECOMMENDED SKILLS
  ========================= */

  const getRecommendedSkills = () => {
    const skills = {
      "Frontend Developer": [
        "React.js",
        "JavaScript",
        "CSS",
        "REST APIs",
      ],

      "Backend Developer": [
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
      ],

      "Full Stack Developer": [
        "React.js",
        "Node.js",
        "MongoDB",
        "API Development",
      ],

      "Java Developer": [
        "Core Java",
        "Spring Boot",
        "SQL",
        "REST APIs",
      ],

      "Python Developer": [
        "Python",
        "Django / Flask",
        "SQL",
        "REST APIs",
      ],

      "Software Developer": [
        "Data Structures",
        "Algorithms",
        "Git",
        "Problem Solving",
      ],

      "Web Developer": [
        "HTML",
        "CSS",
        "JavaScript",
        "Responsive Design",
      ],
    };

    return (
      skills[jobRole] ||
      skills["Software Developer"]
    );
  };

  /* =========================
     CLEANUP
  ========================= */

  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  /* =====================================================
     SETUP SCREEN
  ===================================================== */

  if (!started) {
    return (
      <div className="mock-page">

        <nav className="mock-navbar">

          <div className="mock-logo">
            <span>AI</span>
            Mock Interview
          </div>

          <button
            className="mock-back-btn"
            onClick={() =>
              navigate("/dashboard")
            }
          >
            ← Dashboard
          </button>

        </nav>

        <main className="mock-container">

          <div className="mock-header">

            <p>AI POWERED</p>

            <h1>Mock Interview</h1>

            <span>
              Practice your interview and improve
              your confidence.
            </span>

          </div>

          <div className="interview-card">

            <div className="interview-icon">
              🎯
            </div>

            <h2>
              Prepare for Your Interview
            </h2>

            <p className="card-description">
              Select your job role, experience
              level and interview mode to begin.
            </p>

            {/* Job Role */}

            <div className="form-group">

              <label>
                Job Role
              </label>

              <select
                value={jobRole}
                onChange={(e) =>
                  setJobRole(e.target.value)
                }
              >

                <option>
                  Frontend Developer
                </option>

                <option>
                  Backend Developer
                </option>

                <option>
                  Full Stack Developer
                </option>

                <option>
                  Java Developer
                </option>

                <option>
                  Python Developer
                </option>

                <option>
                  Software Developer
                </option>

                <option>
                  Web Developer
                </option>

              </select>

            </div>

            {/* Experience */}

            <div className="form-group">

              <label>
                Experience Level
              </label>

              <select
                value={experience}
                onChange={(e) =>
                  setExperience(e.target.value)
                }
              >

                <option>
                  Fresher
                </option>

                <option>
                  0-2 Years
                </option>

                <option>
                  2-5 Years
                </option>

                <option>
                  5+ Years
                </option>

              </select>

            </div>

            {/* Interview Mode */}

            <div className="mode-title">

              <h3>
                Choose Interview Mode
              </h3>

              <p>
                Select how you want to answer
                interview questions.
              </p>

            </div>

            <div className="mode-selection">

              {/* TEXT MODE */}

              <div
                className={
                  `mode-card ${
                    interviewMode === "text"
                      ? "mode-active"
                      : ""
                  }`
                }
                onClick={() =>
                  setInterviewMode("text")
                }
              >

                <div className="mode-icon">
                  ⌨️
                </div>

                <h3>
                  Text Interview
                </h3>

                <p>
                  Type your answers using
                  the keyboard.
                </p>

                <span>
                  Text Based
                </span>

              </div>

              {/* VOICE MODE */}

              <div
                className={
                  `mode-card ${
                    interviewMode === "voice"
                      ? "mode-active"
                      : ""
                  }`
                }
                onClick={() =>
                  setInterviewMode("voice")
                }
              >

                <div className="mode-icon">
                  🎤
                </div>

                <h3>
                  Voice Interview
                </h3>

                <p>
                  Listen and answer questions
                  using voice.
                </p>

                <span>
                  Voice Based
                </span>

              </div>

            </div>

            <button
              className="start-interview-btn"
              onClick={startInterview}
            >
              🚀 Start Mock Interview
            </button>

          </div>

        </main>

      </div>
    );
  }

  /* =====================================================
     RESULT SCREEN
  ===================================================== */

  if (finished) {
    const technicalScore =
      getTechnicalScore();

    const communicationScore =
      getCommunicationScore();

    const answerQuality =
      getAnswerQuality();

    return (
      <div className="mock-page">

        <nav className="mock-navbar">

          <div className="mock-logo">

            <span>AI</span>
            Mock Interview

          </div>

          <button
            className="mock-back-btn"
            onClick={() =>
              navigate("/dashboard")
            }
          >
            ← Dashboard
          </button>

        </nav>

        <main className="result-container">

          <div className="result-header">

            <div className="result-icon">
              🎉
            </div>

            <p>
              INTERVIEW COMPLETED
            </p>

            <h1>
              Interview Result
            </h1>

            <span>
              Here is your mock interview
              performance.
            </span>

          </div>

          {/* Final Score */}

          <div className="final-score-card">

            <div className="score-circle">

              <strong>
                {score}
              </strong>

              <span>
                /100
              </span>

            </div>

            <h2>
              {getPerformance()} Performance
            </h2>

            <p>
              You completed the interview
              for <strong>{jobRole}</strong>{" "}
              at <strong>{experience}</strong>{" "}
              level.
            </p>

          </div>

          {/* Performance Cards */}

          <div className="performance-grid">

            <div className="performance-card">

              <span>
                💻
              </span>

              <h3>
                Technical
              </h3>

              <strong>
                {technicalScore}%
              </strong>

              <div className="mini-progress">

                <div
                  style={{
                    width:
                      `${technicalScore}%`,
                  }}
                />

              </div>

            </div>

            <div className="performance-card">

              <span>
                🗣️
              </span>

              <h3>
                Communication
              </h3>

              <strong>
                {communicationScore}%
              </strong>

              <div className="mini-progress">

                <div
                  style={{
                    width:
                      `${communicationScore}%`,
                  }}
                />

              </div>

            </div>

            <div className="performance-card">

              <span>
                🧠
              </span>

              <h3>
                Answer Quality
              </h3>

              <strong>
                {answerQuality}%
              </strong>

              <div className="mini-progress">

                <div
                  style={{
                    width:
                      `${answerQuality}%`,
                  }}
                />

              </div>

            </div>

          </div>

          {/* Result Stats */}

          <div className="result-grid">

            <div className="result-box">

              <div className="result-box-icon">
                🎯
              </div>

              <strong>
                {questions.length}
              </strong>

              <small>
                Questions
              </small>

            </div>

            <div className="result-box">

              <div className="result-box-icon">
                📝
              </div>

              <strong>
                {
                  answers.filter(
                    (answer) =>
                      answer.trim().length > 10
                  ).length
                }
              </strong>

              <small>
                Answered
              </small>

            </div>

            <div className="result-box">

              <div className="result-box-icon">
                🏆
              </div>

              <strong>
                {score}/100
              </strong>

              <small>
                Final Score
              </small>

            </div>

          </div>

          {/* Improvement Roadmap */}

          <div className="roadmap-card">

            <div className="section-heading">

              <span>
                🗺️
              </span>

              <div>

                <h2>
                  Improvement Roadmap
                </h2>

                <p>
                  Follow these steps to improve
                  your interview performance.
                </p>

              </div>

            </div>

            <div className="roadmap">

              <div className="roadmap-step">

                <div className="step-number">
                  1
                </div>

                <div>

                  <h3>
                    Strengthen Technical Skills
                  </h3>

                  <p>
                    Revise important concepts
                    related to {jobRole}.
                  </p>

                </div>

              </div>

              <div className="roadmap-step">

                <div className="step-number">
                  2
                </div>

                <div>

                  <h3>
                    Practice Structured Answers
                  </h3>

                  <p>
                    Use a clear approach:
                    explanation, example and
                    conclusion.
                  </p>

                </div>

              </div>

              <div className="roadmap-step">

                <div className="step-number">
                  3
                </div>

                <div>

                  <h3>
                    Improve Communication
                  </h3>

                  <p>
                    Practice speaking clearly
                    and confidently.
                  </p>

                </div>

              </div>

              <div className="roadmap-step">

                <div className="step-number">
                  4
                </div>

                <div>

                  <h3>
                    Take Another Mock Interview
                  </h3>

                  <p>
                    Repeat interviews regularly
                    and compare your scores.
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Strengths */}

          <div className="strengths-card">

            <div className="roadmap-column">

              <div className="column-title success-title">

                <span>
                  💪
                </span>

                <h2>
                  Strengths
                </h2>

              </div>

              {getStrengths().map(
                (item, index) => (
                  <div
                    className="list-item success-item"
                    key={index}
                  >

                    <span>
                      ✓
                    </span>

                    <p>
                      {item}
                    </p>

                  </div>
                )
              )}

            </div>

            {/* Areas to Improve */}

            <div className="roadmap-column">

              <div className="column-title warning-title">

                <span>
                  ⚠️
                </span>

                <h2>
                  Areas to Improve
                </h2>

              </div>

              {getWeakAreas().map(
                (item, index) => (
                  <div
                    className="list-item warning-item"
                    key={index}
                  >

                    <span>
                      !
                    </span>

                    <p>
                      {item}
                    </p>

                  </div>
                )
              )}

            </div>

          </div>

          {/* Recommended Skills */}

          <div className="skills-card">

            <div className="section-heading">

              <span>
                📚
              </span>

              <div>

                <h2>
                  Recommended Skills
                </h2>

                <p>
                  Focus on these skills for
                  your selected role.
                </p>

              </div>

            </div>

            <div className="skill-list">

              {getRecommendedSkills().map(
                (skill, index) => (
                  <span key={index}>
                    {skill}
                  </span>
                )
              )}

            </div>

          </div>

          {/* Interview Tips */}

          <div className="suggestions-card">

            <h2>
              💡 Interview Tips
            </h2>

            <ul>

              <li>
                Give specific examples from
                your projects.
              </li>

              <li>
                Keep technical answers clear
                and structured.
              </li>

              <li>
                Avoid very short one-line
                answers.
              </li>

              <li>
                Practice regularly to improve
                confidence.
              </li>

            </ul>

          </div>

          {/* Actions */}

          <div className="result-actions">

            <button
              className="restart-btn"
              onClick={restartInterview}
            >
              🔄 Try Again
            </button>

            <button
              className="dashboard-btn"
              onClick={() =>
                navigate("/performance")
              }
            >
              📊 View Performance
            </button>

          </div>

        </main>

      </div>
    );
  }

  /* =====================================================
     INTERVIEW SCREEN
  ===================================================== */

  const progress =
    ((currentQuestion + 1) /
      questions.length) *
    100;

  return (
    <div className="mock-page">

      <nav className="mock-navbar">

        <div className="mock-logo">

          <span>
            AI
          </span>

          Mock Interview

        </div>

        <button
          className="mock-back-btn"
          onClick={() => {

            if (window.speechSynthesis) {
              window.speechSynthesis.cancel();
            }

            setStarted(false);
            setIsListening(false);

          }}
        >
          ← Exit Interview
        </button>

      </nav>

      <main className="interview-container">

        {/* Interview Top */}

        <div className="interview-top">

          <div>

            <p>
              {jobRole.toUpperCase()}
            </p>

            <h1>
              Mock Interview
            </h1>

            <span>

              {experience} •{" "}

              {interviewMode === "voice"
                ? "Voice Mode"
                : "Text Mode"}

            </span>

          </div>

          <div className="question-counter">

            Question{" "}

            <strong>
              {currentQuestion + 1}
            </strong>{" "}

            /{" "}

            <strong>
              {questions.length}
            </strong>

          </div>

        </div>

        {/* Progress */}

        <div className="progress-container">

          <div
            className="progress-bar"
            style={{
              width:
                `${progress}%`,
            }}
          />

        </div>

        {/* Question Card */}

        <div className="question-card">

          <span className="question-type">

            {currentQuestion === 0
              ? "General Question"
              : currentQuestion === 1
              ? "Technical Question"
              : currentQuestion === 2
              ? "Practical Question"
              : "Interview Question"}

          </span>

          <h2>
            {questions[currentQuestion]}
          </h2>

          {/* Voice Controls */}

          <div className="voice-controls">

            <button
              className="speak-btn"
              onClick={speakQuestion}
            >
              🔊 Listen to Question
            </button>

            {interviewMode === "voice" && (
              <button
                className={
                  `mic-btn ${
                    isListening
                      ? "mic-active"
                      : ""
                  }`
                }
                onClick={startVoiceAnswer}
              >

                {isListening
                  ? "🔴 Listening..."
                  : "🎤 Speak Answer"}

              </button>
            )}

          </div>

          <p className="question-help">

            {interviewMode === "voice"
              ? "You can speak your answer using the microphone or type it below."
              : "Type your answer below."}

          </p>

          {/* Answer */}

          <textarea
            value={currentAnswer}
            onChange={(e) =>
              setCurrentAnswer(
                e.target.value
              )
            }
            placeholder={
              interviewMode === "voice"
                ? "Your spoken answer will appear here..."
                : "Type your answer here..."
            }
          />

          {/* Actions */}

          <div className="question-actions">

            <span>
              Take your time and answer clearly.
            </span>

            <button
              className="next-question-btn"
              onClick={saveAnswer}
            >

              {currentQuestion ===
              questions.length - 1
                ? "Finish Interview ✓"
                : "Next Question →"}

            </button>

          </div>

        </div>

        {/* Tip */}

        <div className="interview-tip">

          <span>
            💡
          </span>

          <div>

            <strong>
              Interview Tip
            </strong>

            <p>
              Try to explain your answer
              with a simple example. Clear
              and structured answers make
              a better impression.
            </p>

          </div>

        </div>

      </main>

    </div>
  );
}

export default MockInterview;
