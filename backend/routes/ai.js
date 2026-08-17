const express = require("express");

const router = express.Router();

// ===============================
// COMMON TECHNICAL SKILLS
// ===============================
const technicalSkills = [
  "javascript",
  "react",
  "react.js",
  "node.js",
  "node",
  "express",
  "express.js",
  "mongodb",
  "mysql",
  "sql",
  "python",
  "java",
  "c++",
  "c#",
  "html",
  "css",
  "tailwind",
  "bootstrap",
  "git",
  "github",
  "docker",
  "aws",
  "azure",
  "firebase",
  "php",
  "angular",
  "vue",
  "next.js",
  "rest api",
  "api",
  "machine learning",
  "data analysis",
  "excel",
  "c",
];

// ===============================
// COMMON SOFT SKILLS
// ===============================
const softSkills = [
  "communication",
  "leadership",
  "teamwork",
  "problem solving",
  "problem-solving",
  "time management",
  "adaptability",
  "creativity",
  "critical thinking",
  "collaboration",
  "presentation",
  "decision making",
  "decision-making",
];

// ===============================
// HELPER FUNCTION
// ===============================
function containsKeyword(text, keyword) {
  const normalKeyword = keyword.toLowerCase();

  const normalText = text.toLowerCase();

  const compactText = normalText.replace(/\s+/g, "");

  const compactKeyword = normalKeyword.replace(/\s+/g, "");

  return (
    normalText.includes(normalKeyword) ||
    compactText.includes(compactKeyword)
  );
}

// ===============================
// ANALYZE RESUME
// ===============================
router.post("/analyze-resume", async (req, res) => {
  try {
    const { resumeText } = req.body;

    // Check resume text
    if (!resumeText || !resumeText.trim()) {
      return res.status(400).json({
        success: false,
        message: "Resume text is required",
      });
    }

    // Original text
    const originalText = resumeText;

    // Lowercase text
    const text = resumeText.toLowerCase();

    // Remove extra spaces
    const normalizedText = text
      .replace(/\s+/g, " ")
      .trim();

    // Remove all spaces
    const compactText = text.replace(/\s+/g, "");

    // ===============================
    // FIND TECHNICAL SKILLS
    // ===============================

    const foundTechnicalSkills = technicalSkills.filter((skill) => {
      return containsKeyword(originalText, skill);
    });

    // Remove duplicate skills
    const uniqueTechnicalSkills = [
      ...new Set(foundTechnicalSkills),
    ];

    // ===============================
    // FIND SOFT SKILLS
    // ===============================

    const foundSoftSkills = softSkills.filter((skill) => {
      return containsKeyword(originalText, skill);
    });

    const uniqueSoftSkills = [
      ...new Set(foundSoftSkills),
    ];

    // ===============================
    // SECTION DETECTION
    // ===============================

    const sections = {
      contact:
        /email|phone|mobile|contact/i.test(normalizedText) ||
        /email|phone|mobile|contact/i.test(compactText),

      summary:
        /summary|objective|profile|aboutme/i.test(normalizedText) ||
        /summary|objective|profile|aboutme/i.test(compactText),

      education:
        /education|degree|bachelor|master|university|college|qualification/i.test(
          normalizedText
        ) ||
        /education|degree|bachelor|master|university|college|qualification/i.test(
          compactText
        ),

      experience:
        /experience|workhistory|employment|internship|workexperience/i.test(
          normalizedText
        ) ||
        /experience|workhistory|employment|internship|workexperience/i.test(
          compactText
        ),

      skills:
        /skills|technicalskills|softskill|softskills|technologies/i.test(
          normalizedText
        ) ||
        /skills|technicalskills|softskill|softskills|technologies/i.test(
          compactText
        ),

      projects:
        /projects|projectexperience|projectwork/i.test(
          normalizedText
        ) ||
        /projects|projectexperience|projectwork/i.test(
          compactText
        ),

      certifications:
        /certification|certifications|certificate/i.test(
          normalizedText
        ) ||
        /certification|certifications|certificate/i.test(
          compactText
        ),
    };

    // ===============================
    // RESUME SCORE
    // ===============================

    let score = 0;

    if (sections.contact) {
      score += 15;
    }

    if (sections.summary) {
      score += 10;
    }

    if (sections.education) {
      score += 15;
    }

    if (sections.experience) {
      score += 15;
    }

    if (sections.skills) {
      score += 15;
    }

    if (sections.projects) {
      score += 15;
    }

    if (sections.certifications) {
      score += 5;
    }

    // Technical skill bonus
    if (uniqueTechnicalSkills.length >= 3) {
      score += 5;
    }

    // Soft skill bonus
    if (uniqueSoftSkills.length >= 2) {
      score += 5;
    }

    // Maximum 100
    score = Math.min(score, 100);

    // ===============================
    // STRENGTHS
    // ===============================

    const strengths = [];

    if (sections.contact) {
      strengths.push(
        "Contact information is present."
      );
    }

    if (sections.education) {
      strengths.push(
        "Education details are included."
      );
    }

    if (sections.skills) {
      strengths.push(
        "Skills section is available."
      );
    }

    if (sections.projects) {
      strengths.push(
        "Projects section is present."
      );
    }

    if (sections.experience) {
      strengths.push(
        "Experience or internship details are included."
      );
    }

    if (sections.certifications) {
      strengths.push(
        "Certifications are mentioned."
      );
    }

    if (uniqueTechnicalSkills.length > 0) {
      strengths.push(
        `${uniqueTechnicalSkills.length} technical skill(s) detected.`
      );
    }

    if (uniqueSoftSkills.length > 0) {
      strengths.push(
        "Soft skills are mentioned."
      );
    }

    if (strengths.length === 0) {
      strengths.push(
        "Resume text was successfully extracted."
      );
    }

    // ===============================
    // MISSING AREAS
    // ===============================

    const missingSkills = [];

    if (!sections.summary) {
      missingSkills.push(
        "Professional Summary / Objective"
      );
    }

    if (!sections.experience) {
      missingSkills.push(
        "Work Experience / Internship"
      );
    }

    if (!sections.projects) {
      missingSkills.push(
        "Projects"
      );
    }

    if (!sections.skills) {
      missingSkills.push(
        "Skills Section"
      );
    }

    if (!sections.certifications) {
      missingSkills.push(
        "Certifications"
      );
    }

    if (uniqueTechnicalSkills.length < 3) {
      missingSkills.push(
        "More relevant technical skills"
      );
    }

    // ===============================
    // IMPROVEMENT SUGGESTIONS
    // ===============================

    const suggestions = [];

    if (!sections.summary) {
      suggestions.push(
        "Add a short professional summary at the top of the resume."
      );
    }

    if (!sections.experience) {
      suggestions.push(
        "Add internship, training, or work experience with measurable achievements."
      );
    }

    if (!sections.projects) {
      suggestions.push(
        "Add 2-3 relevant projects and mention the technologies used."
      );
    }

    if (!sections.skills) {
      suggestions.push(
        "Create a dedicated technical skills section."
      );
    }

    if (uniqueTechnicalSkills.length < 3) {
      suggestions.push(
        "Add technical skills related to your target job role."
      );
    }

    suggestions.push(
      "Use bullet points instead of long paragraphs."
    );

    suggestions.push(
      "Use clear headings and consistent formatting."
    );

    suggestions.push(
      "Add measurable achievements wherever possible."
    );

    suggestions.push(
      "Customize your resume according to the job description."
    );

    // ===============================
    // ATS FEEDBACK
    // ===============================

    let atsFeedback = "";

    if (score >= 80) {
      atsFeedback =
        "Your resume has a strong structure and good coverage of important sections. It is reasonably ATS-friendly. Continue adding job-specific keywords and measurable achievements.";
    } else if (score >= 60) {
      atsFeedback =
        "Your resume has a good basic structure, but some sections or relevant keywords can be improved. Add more job-specific skills and measurable achievements.";
    } else {
      atsFeedback =
        "Your resume needs improvement in structure, keywords, and important sections. Add a professional summary, relevant skills, projects, and measurable achievements.";
    }

    // ===============================
    // FINAL ANALYSIS TEXT
    // ===============================

    const analysis = `
1. Resume Score: ${score}/100

2. Technical Skills:
${
  uniqueTechnicalSkills.length > 0
    ? uniqueTechnicalSkills
        .map((skill) => `- ${skill}`)
        .join("\n")
    : "- No common technical skills detected"
}

3. Soft Skills:
${
  uniqueSoftSkills.length > 0
    ? uniqueSoftSkills
        .map((skill) => `- ${skill}`)
        .join("\n")
    : "- No common soft skills detected"
}

4. Strengths:
${strengths.map((item) => `- ${item}`).join("\n")}

5. Missing Skills / Areas:
${
  missingSkills.length > 0
    ? missingSkills
        .map((item) => `- ${item}`)
        .join("\n")
    : "- No major missing areas detected"
}

6. Improvement Suggestions:
${suggestions.map((item) => `- ${item}`).join("\n")}

7. ATS Feedback:
${atsFeedback}
`;

    // ===============================
    // SEND RESPONSE
    // ===============================

    res.status(200).json({
      success: true,

      message: "Resume analyzed successfully",

      analysis,

      score,

      technicalSkills: uniqueTechnicalSkills,

      softSkills: uniqueSoftSkills,

      strengths,

      missingSkills,

      suggestions,

      atsFeedback,
    });

  } catch (error) {
    console.error(
      "Resume Analysis Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Resume analysis failed",
    });
  }
});

module.exports = router;