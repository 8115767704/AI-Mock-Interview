import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ResumeAnalyzer.css";
import { API_URL } from "../config";

function ResumeAnalyzer() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // ===============================
  // FILE SELECT
  // ===============================
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      alert("Please select a PDF file.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5 MB.");
      return;
    }

    setFile(selectedFile);
    setResult(null);
  };

  // ===============================
  // UPLOAD RESUME
  // ===============================
  const handleUpload = async () => {
    if (!file) {
      alert("Please select your resume first.");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const response = await fetch(
        `${API_URL}/api/resume/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Resume upload failed.");
        return;
      }

      setResult(data);
    } catch (error) {
      console.error("Resume Upload Error:", error);

      alert(
        "Unable to connect to server. Please make sure backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // ANALYZE RESUME
  // ===============================
  const handleAnalyze = async () => {
    if (!result?.resumeText) {
      alert("Please upload your resume first.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/ai/analyze-resume`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            resumeText: result.resumeText,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Resume analysis failed.");
        return;
      }

      setResult((previous) => ({
        ...previous,
        ...data,
      }));
    } catch (error) {
      console.error("AI Resume Error:", error);

      alert("Unable to connect to analysis server.");
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // GET SCORE FROM AI RESPONSE
  // ===============================
  const getScore = () => {
    if (!result?.analysis) return 0;

    const match = result.analysis.match(
      /Resume Score:\s*(\d+)\s*\/\s*100/i
    );

    return match ? Number(match[1]) : 0;
  };

  // ===============================
  // EXTRACT SECTION
  // ===============================
  const getSection = (title, nextTitle) => {
    if (!result?.analysis) return "";

    const text = result.analysis;

    const startRegex = new RegExp(
      `${title}[\\s\\S]*?`,
      "i"
    );

    const startMatch = text.match(startRegex);

    if (!startMatch) return "";

    const startIndex =
      startMatch.index + startMatch[0].length;

    let endIndex = text.length;

    if (nextTitle) {
      const endRegex = new RegExp(
        nextTitle,
        "i"
      );

      const endMatch = text
        .slice(startIndex)
        .match(endRegex);

      if (endMatch) {
        endIndex =
          startIndex + endMatch.index;
      }
    }

    return text
      .slice(startIndex, endIndex)
      .trim();
  };

  // ===============================
  // CONVERT TEXT INTO LIST
  // ===============================
  const makeList = (text) => {
    if (!text) return [];

    return text
      .split("\n")
      .map((item) =>
        item
          .replace(/^[-•*]\s*/, "")
          .replace(/^\d+[).\s]+/, "")
          .trim()
      )
      .filter((item) => item.length > 0);
  };

  const score = getScore();

  const technicalSkills = makeList(
    getSection(
      "2. Technical Skills:",
      "3. Soft Skills:"
    )
  );

  const softSkills = makeList(
    getSection(
      "3. Soft Skills:",
      "4. Strengths:"
    )
  );

  const strengths = makeList(
    getSection(
      "4. Strengths:",
      "5. Missing Skills"
    )
  );

  const missingSkills = makeList(
    getSection(
      "5. Missing Skills / Areas:",
      "6. Improvement Suggestions:"
    )
  );

  const suggestions = makeList(
    getSection(
      "6. Improvement Suggestions:",
      "7. ATS Feedback:"
    )
  );

  const atsFeedback = getSection(
    "7. ATS Feedback:",
    null
  );

  return (
    <div className="resume-page">

      {/* ================= NAVBAR ================= */}

      <nav className="resume-navbar">

        <div className="resume-logo">
          <span>AI</span>
          Mock Interview
        </div>

        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          ← Dashboard
        </button>

      </nav>

      {/* ================= MAIN ================= */}

      <main className="resume-container">

        {/* ================= HEADER ================= */}

        <div className="resume-header">

          <p>AI POWERED</p>

          <h1>
            Resume Analyzer
          </h1>

          <span>
            Upload your resume and get
            detailed AI-powered feedback.
          </span>

        </div>

        {/* ================= UPLOAD CARD ================= */}

        <div className="upload-card">

          <div className="upload-icon">
            📄
          </div>

          <h2>
            Upload Your Resume
          </h2>

          <p>
            Supported format: PDF
            <br />
            Maximum file size: 5 MB
          </p>

          <label className="file-label">

            Choose PDF

            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
            />

          </label>

          {file && (
            <div className="selected-file">

              <span>📄</span>

              <div>

                <strong>
                  {file.name}
                </strong>

                <small>
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </small>

              </div>

            </div>
          )}

          <button
            className="analyze-btn"
            onClick={handleUpload}
            disabled={!file || loading}
          >
            {loading
              ? "Processing..."
              : "Upload Resume"}
          </button>

        </div>

        {/* ================= UPLOAD RESULT ================= */}

        {result && (
          <div className="result-card">

            <div className="success-icon">
              ✓
            </div>

            <h2>
              Resume Uploaded Successfully
            </h2>

            {result.fileName && (
              <p>
                File:
                <strong>
                  {" "}
                  {result.fileName}
                </strong>
              </p>
            )}

            {result.textLength && (
              <p>
                Extracted text:
                <strong>
                  {" "}
                  {result.textLength}
                </strong>{" "}
                characters
              </p>
            )}

            {/* ================= RESUME TEXT ================= */}

            {result.resumeText && (
              <div className="resume-preview">

                <h3>
                  Extracted Resume Text
                </h3>

                <div className="resume-text">
                  {result.resumeText}
                </div>

              </div>
            )}

            {/* ================= AI BUTTON ================= */}

            {result.resumeText &&
              !result.analysis && (
                <button
                  className="ai-analyze-btn"
                  onClick={handleAnalyze}
                  disabled={loading}
                >
                  {loading
                    ? "Analyzing..."
                    : "🤖 Analyze Resume with AI"}
                </button>
              )}

          </div>
        )}

        {/* ================= AI RESULT ================= */}

        {result?.analysis && (
          <div className="ai-result-card">

            {/* HEADER */}

            <div className="ai-result-header">

              <div className="ai-icon">
                🤖
              </div>

              <div>

                <h2>
                  AI Resume Analysis
                </h2>

                <p>
                  Resume feedback and
                  improvement suggestions
                </p>

              </div>

            </div>

            {/* ================= SCORE ================= */}

            <div className="score-box">

              <div>

                <span>
                  Resume Score
                </span>

                <small>
                  Overall resume quality
                </small>

              </div>

              <strong>
                {score}/100
              </strong>

            </div>

            {/* ================= TECHNICAL SKILLS ================= */}

            <div className="analysis-section">

              <div className="section-heading">
                <span>🛠️</span>
                <h3>
                  Technical Skills
                </h3>
              </div>

              <div className="skill-list">

                {technicalSkills.length > 0 ? (
                  technicalSkills.map(
                    (skill, index) => (
                      <span
                        className="skill-tag"
                        key={index}
                      >
                        {skill}
                      </span>
                    )
                  )
                ) : (
                  <p>
                    No technical skills detected.
                  </p>
                )}

              </div>

            </div>

            {/* ================= SOFT SKILLS ================= */}

            <div className="analysis-section">

              <div className="section-heading">
                <span>💬</span>

                <h3>
                  Soft Skills
                </h3>
              </div>

              <ul className="analysis-list">

                {softSkills.length > 0 ? (
                  softSkills.map(
                    (skill, index) => (
                      <li key={index}>
                        {skill}
                      </li>
                    )
                  )
                ) : (
                  <li>
                    No common soft skills detected.
                  </li>
                )}

              </ul>

            </div>

            {/* ================= STRENGTHS ================= */}

            <div className="analysis-section">

              <div className="section-heading">
                <span>⭐</span>

                <h3>
                  Strengths
                </h3>
              </div>

              <ul className="analysis-list success-list">

                {strengths.length > 0 ? (
                  strengths.map(
                    (item, index) => (
                      <li key={index}>
                        {item}
                      </li>
                    )
                  )
                ) : (
                  <li>
                    No strengths detected.
                  </li>
                )}

              </ul>

            </div>

            {/* ================= MISSING SKILLS ================= */}

            <div className="analysis-section">

              <div className="section-heading">
                <span>⚠️</span>

                <h3>
                  Missing Skills / Areas
                </h3>
              </div>

              <ul className="analysis-list warning-list">

                {missingSkills.length > 0 ? (
                  missingSkills.map(
                    (item, index) => (
                      <li key={index}>
                        {item}
                      </li>
                    )
                  )
                ) : (
                  <li>
                    No major missing areas detected.
                  </li>
                )}

              </ul>

            </div>

            {/* ================= SUGGESTIONS ================= */}

            <div className="analysis-section">

              <div className="section-heading">
                <span>💡</span>

                <h3>
                  Improvement Suggestions
                </h3>
              </div>

              <ul className="analysis-list">

                {suggestions.length > 0 ? (
                  suggestions.map(
                    (item, index) => (
                      <li key={index}>
                        {item}
                      </li>
                    )
                  )
                ) : (
                  <li>
                    Keep improving your resume.
                  </li>
                )}

              </ul>

            </div>

            {/* ================= ATS ================= */}

            <div className="analysis-section ats-section">

              <div className="section-heading">
                <span>📊</span>

                <h3>
                  ATS Feedback
                </h3>
              </div>

              <p className="ats-text">
                {atsFeedback ||
                  "ATS feedback is not available."}
              </p>

            </div>

            {/* ================= RAW RESPONSE ================= */}

            <details className="raw-analysis">

              <summary>
                View complete AI analysis
              </summary>

              <pre>
                {result.analysis}
              </pre>

            </details>

          </div>
        )}

      </main>

    </div>
  );
}

export default ResumeAnalyzer;