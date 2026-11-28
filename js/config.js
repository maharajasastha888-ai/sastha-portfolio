/**
 * Portfolio Configuration for Maharaja Sastha H
 * ---------------------------------------------
 * Edit skill percentages, project repository/demo URLs, or resume link here
 * without modifying the HTML or core application logic.
 */
window.PORTFOLIO_CONFIG = {
  typingRoles: [
    "AI & Web Developer",
    "Computer Vision Builder",
    "Full-Stack CS Student",
    "OCR & Automation Enthusiast"
  ],

  /**
   * Resume URL:
   * Defaults to the built-in printable resume page (`resume.html`).
   * To serve a static PDF instead, place it in `assets/` and update this path,
   * e.g. "assets/Maharaja-Sastha-H-Resume.pdf".
   */
  resumeUrl: "resume.html",

  /**
   * Configurable Skill Percentages:
   * Set `percentage` to a number between 0 and 100 (e.g., 85) to display an exact
   * percentage and fixed progress bar fill. Leave as `null` to display only the
   * verified stage label with an animated indicator without inventing scores.
   */
  skills: {
    python:     { label: "Python",     stage: "Core · Basic",        percentage: null },
    java:       { label: "Java",       stage: "Core · Intermediate", percentage: null },
    sql:        { label: "SQL",        stage: "MySQL · Database",    percentage: null },
    html:       { label: "HTML",       stage: "Semantic HTML5",      percentage: null },
    css:        { label: "CSS",        stage: "Modern CSS3",         percentage: null },
    javascript: { label: "JavaScript", stage: "Interactive Web",     percentage: null }
  },

  /**
   * Optional per-project GitHub repo & Live Demo URLs.
   * When `liveUrl` is null, clicking "Live Demo" opens an interactive preview modal.
   */
  projects: {
    "ats-analyzer": {
      githubUrl: "https://github.com/maharajasastha888-ai",
      liveUrl: null
    },
    "bill-scanner": {
      githubUrl: "https://github.com/maharajasastha888-ai",
      liveUrl: null
    },
    "oct-scanner": {
      githubUrl: "https://github.com/maharajasastha888-ai",
      liveUrl: null
    },
    "opencv-apps": {
      githubUrl: "https://github.com/maharajasastha888-ai",
      liveUrl: null
    },
    "ai-healthcare": {
      githubUrl: "https://github.com/maharajasastha888-ai",
      liveUrl: null
    },
    "hospital-ms": {
      githubUrl: "https://github.com/maharajasastha888-ai",
      liveUrl: null
    }
  }
};

