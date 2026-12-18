import React from 'react';
import { ArrowLeft, Printer, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const sectionHeadingStyle = {
  fontSize: '12.5px',
  fontWeight: '700',
  color: '#000000',
  letterSpacing: '0.6px',
  margin: '0 0 8px 0',
  borderBottom: '1px solid #d1d5db',
  paddingBottom: '3px',
  textTransform: 'uppercase',
};

const bulletListStyle = {
  margin: '0',
  paddingLeft: '18px',
  fontSize: '11px',
  color: '#222222',
  lineHeight: '1.45',
  listStyleType: 'disc',
};

const skillsData = [
  { label: 'Frontend', value: 'React.js, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Vite' },
  { label: 'Backend & APIs', value: 'RESTful APIs, Node.js (Express), Python (FastAPI, Django), Spring Boot, JWT Authentication, RBAC, Microservices, Workflow Design' },
  { label: 'Databases', value: 'PostgreSQL, MySQL, SQL (queries, joins, indexing, optimisation), MongoDB, MongoDB Atlas' },
  { label: 'AI & LLM', value: 'OpenAI API, LLM APIs, Claude Code, Cursor, GitHub Copilot, Pandas, NumPy, OpenCV' },
  { label: 'Cloud & DevOps', value: 'AWS (EC2), Docker, Docker Compose, GitLab CI/CD, GitHub, Git, PM2, Vercel, Render' },
  { label: 'Testing & Practices', value: 'Jest, Postman, unit and API testing, SDLC, Agile, Data Structures & Algorithms, System Design' },
];

const experienceData = [
  {
    role: 'Full Stack Developer',
    company: 'Procurement Genie Pvt Ltd, B2B Procurement SaaS',
    period: 'Dec 2024 – Present',
    bullets: [
      'Led a 3-engineer, 7-month migration of the procurement product from a legacy Spring Boot/JSP application to a React and Node.js (MERN) stack.',
      'Cut page load times from 3.5s to 1s (~70% faster) by combining pagination, caching, database query indexing and code splitting.',
      'Built and consumed RESTful APIs for end-to-end procurement workflows spanning legacy Java and MERN codebases (vendor onboarding, tenders, RFQs, approvals, purchase orders, auction bidding), secured with JWT and RBAC.',
      'Wrote Jest unit tests and Postman API tests that caught bugs before release, and set up MongoDB Atlas alerts to monitor database health.',
      'Implemented a GitLab CI/CD pipeline that automatically tests, builds and deploys on each push, and deployed Node.js services on AWS EC2 with PM2 and Docker Compose.',
      'Review AI-generated code daily with Claude Code, Cursor and GitHub Copilot, confirming correctness with Jest tests.',
    ],
  },
  {
    role: 'PHP Developer Intern',
    company: 'V3Cube Technolabs',
    period: 'Jan 2024 – Jun 2024',
    bullets: [
      'Built an admin dashboard and full CRUD module in PHP, JavaScript, HTML and CSS, adopted by the company for internal use.',
    ],
  },
  {
    role: 'Python Developer Intern',
    company: 'Seawind Solutions',
    period: 'Sep 2023 – Dec 2023',
    bullets: [
      'Processed datasets with Python, NumPy and Pandas, and contributed to full-stack development throughout the software lifecycle.',
    ],
  },
];

const projectsData = [
  {
    title: 'TodoChimp – Task Management System',
    stack: 'React, Node.js, REST APIs, PostgreSQL, OpenAI API',
    bullets: [
      'Built RESTful APIs and a React frontend for a multi-user task delegation platform with an activity log, an analytics dashboard exposing pipeline blockages, RBAC and JWT authentication.',
      "Multi-step task workflow on the OpenAI API: routes each task to the next owner and generates an AI summary of the prior owner's work.",
      'Failure handling for the AI step: failed OpenAI calls are logged and retried; if the retry fails, the task proceeds without a summary, so the workflow never blocks.',
    ],
  },
  {
    title: 'AI Service – LLM Integration Platform',
    stack: 'Microservices, LLM APIs',
    bullets: [
      'Centralized microservice for LLM calls across web applications, with prompt versioning, token-usage tracking and rate limiting.',
    ],
  },
  {
    title: 'Climate Hazard Trend Analyzer',
    liveUrl: 'https://climate-hazard-analyzer-webb.vercel.app/',
    stack: 'React, FastAPI, MongoDB Atlas',
    bullets: [
      'Full-stack heatwave trend app using WMO baselines and Mann-Kendall tests; cached responses return in under 500ms.',
    ],
  },
  {
    title: 'Facial Recognition Attendance System',
    stack: 'OpenCV, FastAPI, Next.js',
    bullets: [
      'Real-time attendance with 99.8% matching accuracy on a tested dataset; prevents proxy check-ins.',
    ],
  },
];

const educationData = [
  {
    degree: 'Bachelor of Engineering, Computer Engineering, SAL College of Engineering',
    details: '2021 – 2024 | CGPA: 8.0',
  },
  {
    degree: 'Diploma, Computer Engineering, L.J. University',
    details: '2019 – 2021 | CGPA: 9.0',
  },
];

const Resume = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0c0c0c',
      color: '#e8e8e8',
      padding: '24px 16px',
      fontFamily: "'Inter', 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      boxSizing: 'border-box',
    }}>
      {/* CSS Stylesheet for Screen Styling & Flawless A4 Printing */}
      <style>{`
        /* Print-specific layout overrides */
        @media print {
          html, body {
            background: #ffffff !important;
            color: #000000 !important;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          
          /* Hide all non-printable components */
          header, footer, .control-bar, .no-print {
            display: none !important;
          }

          /* Reset resume container to use full page width and natural white flow */
          .resume-container {
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            background: #ffffff !important;
            border-radius: 0 !important;
            border: none !important;
          }

          /* Define exact print area spacing */
          .resume-sheet {
            padding: 0.35in 0.4in !important;
            box-sizing: border-box;
          }

          /* Prevent page-breaks in the middle of sections or entries */
          .avoid-break {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }

          /* Custom page margin setting for PDF export */
          @page {
            size: A4 portrait;
            margin: 0.3in 0.3in;
          }

          /* Ensure links show as standard black text in print */
          a {
            color: #000000 !important;
            text-decoration: none !important;
          }
        }

        /* Screen-specific interactive styles */
        .action-btn:hover {
          background: #ffffff !important;
          color: #000000 !important;
          transform: translateY(-1px);
        }
        .back-btn:hover {
          background: rgba(255, 255, 255, 0.08) !important;
          color: #ffffff !important;
        }
        .resume-link {
          color: #2563eb;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .resume-link:hover {
          text-decoration: underline;
          color: #1d4ed8;
        }
      `}</style>

      {/* 1. Control / Navigation Bar (Screen Only) */}
      <div className="control-bar" style={{
        maxWidth: '820px',
        margin: '0 auto 20px auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: '#191919',
        border: '1px solid #2e2e2e',
        borderRadius: '16px',
        padding: '12px 18px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.6)',
      }}>
        <Link to="/" className="back-btn" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'transparent',
          border: '1px solid #333',
          color: '#aaa',
          padding: '8px 16px',
          borderRadius: '10px',
          fontSize: '13px',
          fontWeight: '500',
          textDecoration: 'none',
          cursor: 'pointer',
          transition: 'all 0.25s ease',
        }}>
          <ArrowLeft size={15} /> Back to Portfolio
        </Link>

        <div style={{ display: 'flex', gap: '10px' }}>
          <a
            href={`${import.meta.env.BASE_URL}Abhay_Gadhvi_Resume.pdf`}
            download="Abhay_Gadhvi_Resume.pdf"
            className="action-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: '#e8e8e8',
              border: '1px solid #e8e8e8',
              color: '#000',
              padding: '8px 16px',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              textDecoration: 'none',
              transition: 'all 0.25s ease',
            }}
          >
            <Download size={15} /> Download PDF
          </a>

          <button onClick={handlePrint} className="action-btn" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'transparent',
            border: '1px solid #444',
            color: '#e8e8e8',
            padding: '8px 16px',
            borderRadius: '10px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
          }}>
            <Printer size={15} /> Print
          </button>
        </div>
      </div>

      {/* 2. A4 Resume Page Sheet */}
      <div className="resume-container" style={{
        maxWidth: '820px',
        margin: '0 auto',
        background: '#ffffff',
        color: '#000000',
        borderRadius: '12px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.8)',
        overflow: 'hidden',
        border: '1px solid #2e2e2e',
      }}>
        <div className="resume-sheet" style={{
          padding: '48px 56px',
          boxSizing: 'border-box',
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }}>

          {/* HEADER SECTION */}
          <div style={{
            textAlign: 'center',
            marginBottom: '16px',
            borderBottom: '1px solid #000',
            paddingBottom: '10px',
          }}>
            <h1 style={{
              fontSize: '26px',
              fontWeight: '700',
              color: '#000000',
              margin: '0 0 4px 0',
              letterSpacing: '-0.3px',
            }}>Abhay Gadhvi</h1>
            <div style={{
              fontSize: '12.5px',
              fontWeight: '600',
              color: '#333333',
              marginBottom: '6px',
            }}>
              Full Stack Developer | React · Node.js · TypeScript · Python · REST APIs · SQL &amp; NoSQL · LLM Applications
            </div>
            <div style={{
              fontSize: '10.5px',
              color: '#444444',
              fontWeight: '400',
              lineHeight: '1.6',
            }}>
              <span>Ahmedabad, Gujarat, India</span>
              <span style={{ margin: '0 6px', color: '#999' }}>|</span>
              <a href="tel:9099480268" className="resume-link">+91 9099480268</a>
              <span style={{ margin: '0 6px', color: '#999' }}>|</span>
              <a href="mailto:gadhviabhay11@gmail.com" className="resume-link">gadhviabhay11@gmail.com</a>
              <span style={{ margin: '0 6px', color: '#999' }}>|</span>
              <a href="https://www.linkedin.com/in/abhay-gadhvi-full-stack-developer/" target="_blank" rel="noreferrer" className="resume-link">LinkedIn</a>
              <span style={{ margin: '0 6px', color: '#999' }}>|</span>
              <a href="https://github.com/abhaygadhvi11" target="_blank" rel="noreferrer" className="resume-link">GitHub</a>
              <span style={{ margin: '0 6px', color: '#999' }}>|</span>
              <a href="https://abhaygadhvi11.github.io/my-portfolio/" target="_blank" rel="noreferrer" className="resume-link">Portfolio</a>
            </div>
          </div>

          {/* PROFESSIONAL SUMMARY SECTION */}
          <div className="avoid-break" style={{ marginBottom: '16px' }}>
            <h2 style={sectionHeadingStyle}>PROFESSIONAL SUMMARY</h2>
            <p style={{ margin: 0, fontSize: '11px', color: '#222222', lineHeight: '1.45' }}>
              Full Stack Developer with 3 years of experience building React, Node.js and Python applications and RESTful APIs for a B2B procurement SaaS, with JWT authentication and role-based access control. Led a 3-engineer migration from Spring Boot/JSP to React and Node.js that cut page load time ~70% (3.5s to 1s). Built LLM features on the OpenAI API, and use Claude Code, Cursor and GitHub Copilot daily, validating AI-generated code with Jest tests.
            </p>
          </div>

          {/* SKILLS SECTION */}
          <div className="avoid-break" style={{ marginBottom: '16px' }}>
            <h2 style={sectionHeadingStyle}>SKILLS</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', fontSize: '11px', color: '#222222', lineHeight: '1.45' }}>
              {skillsData.map((item) => (
                <div key={item.label}>
                  <strong>{item.label}:</strong> {item.value}
                </div>
              ))}
            </div>
          </div>

          {/* PROFESSIONAL EXPERIENCE SECTION */}
          <div style={{ marginBottom: '16px' }}>
            <h2 style={sectionHeadingStyle}>PROFESSIONAL EXPERIENCE</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {experienceData.map((job) => (
                <div key={`${job.role}-${job.company}`} className="avoid-break">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '3px' }}>
                    <div style={{ fontSize: '12px', color: '#000000' }}>
                      <strong>{job.role}</strong>
                      <span style={{ color: '#444444' }}> | </span>
                      <span style={{ fontStyle: 'italic', color: '#444444', fontSize: '11.5px' }}>{job.company}</span>
                    </div>
                    <div style={{ fontSize: '11px', fontWeight: '600', color: '#333333', whiteSpace: 'nowrap' }}>
                      {job.period}
                    </div>
                  </div>
                  <ul style={bulletListStyle}>
                    {job.bullets.map((bullet, idx) => (
                      <li key={idx} style={{ marginBottom: idx === job.bullets.length - 1 ? '0px' : '2.5px' }}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* PROJECTS SECTION */}
          <div style={{ marginBottom: '16px' }}>
            <h2 style={sectionHeadingStyle}>PROJECTS</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {projectsData.map((project) => (
                <div key={project.title} className="avoid-break">
                  <div style={{ fontSize: '12px', fontWeight: '700', color: '#000000', marginBottom: '3px' }}>
                    {project.title}
                    {project.liveUrl && (
                      <>
                        {' ('}
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="resume-link" style={{ fontWeight: '600' }}>Live link</a>
                        {')'}
                      </>
                    )}
                    <span style={{ fontWeight: '400', fontStyle: 'italic', fontSize: '11px', color: '#444' }}> | {project.stack}</span>
                  </div>
                  <ul style={bulletListStyle}>
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx} style={{ marginBottom: idx === project.bullets.length - 1 ? '0px' : '2.5px' }}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* CERTIFICATIONS SECTION */}
          <div className="avoid-break" style={{ marginBottom: '16px' }}>
            <h2 style={sectionHeadingStyle}>CERTIFICATIONS</h2>
            <ul style={bulletListStyle}>
              <li style={{ marginBottom: '2.5px' }}>Data Analytics &amp; Management – Google (Coursera)</li>
              <li style={{ marginBottom: '0px' }}>Data Visualization – Google (Coursera)</li>
            </ul>
          </div>

          {/* EDUCATION SECTION */}
          <div className="avoid-break" style={{ marginBottom: '0px' }}>
            <h2 style={sectionHeadingStyle}>EDUCATION</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {educationData.map((edu) => (
                <div key={edu.degree}>
                  <div style={{ fontSize: '11.5px', fontWeight: '700', color: '#000000' }}>
                    {edu.degree}
                  </div>
                  <div style={{ fontSize: '11px', color: '#333333' }}>
                    {edu.details}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Resume;
