import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

const RESUME_URL = 'https://rohan-200.github.io/brishti-resume/';

const resume = {
  name: 'Brishti Dutta',
  title: 'English Teacher',
  email: 'brishti.uluberia@gmail.com',
  phone: '+91 9007029517',
  location: 'Uluberia, Howrah, West Bengal – 711315',
  objective:
    'Dedicated English educator with 3 years of primary classroom experience in a CISCE-affiliated school. Committed to fostering strong reading, writing, and communication skills within a supportive learning environment that encourages students’ academic, social, and emotional growth.',
  experience: [
    {
      role: 'Assistant Teacher – English',
      institution: 'Ideal Public School (Affiliated to CISCE)',
      duration: 'Nov 2022 – Nov 2025 (3 Years)',
      highlights: [
        'Taught English Language to primary-level students from Class I to Class V.',
        'Designed structured, engaging lesson plans and interactive classroom activities aligned with curriculum goals.',
        'Strengthened students’ foundational reading comprehension, grammar, and spoken communication skills.',
        'Coordinated and led classroom initiatives as well as school extracurricular activities.',
      ],
    },
  ],
  education: [
    {
      degree: 'B.A. (Honours) in English Literature',
      institution: 'Uluberia College, University of Calcutta',
      result: 'Grade: A | CGPA: 7.257',
    },
    {
      degree: 'Higher Secondary (10+2)',
      institution: 'Uluberia High School (West Bengal Board)',
      result: 'Grade: A | Score: 79.6%',
    },
    {
      degree: 'Secondary (10th)',
      institution: "Uluberia Binapani Girls' High School",
      result: 'Grade: A | Score: 75%',
    },
  ],
  skills: [
    'Classroom Management',
    'Lesson Planning & Curriculum Delivery',
    'Excellent Communication Skills',
    'Student Engagement',
    'Basic Computer Knowledge',
  ],
  additional:
    'Completed Computer Application Course from Youth Computer Training Centre (80%).',
  interests: ['Traveling', 'Music', 'Cooking', 'Drawing', 'Gardening'],
  declaration:
    'I hereby declare that all the information provided above is true and accurate to the best of my knowledge.',
};

export default function App() {
  return (
    <div className="page-wrapper">
      <div className="toolbar no-print">
        <button className="print-btn" onClick={() => window.print()}>
          Print / Save as PDF
        </button>
      </div>

      <main className="resume">
        {/* HEADER */}
        <header className="resume-header">
          <div>
            <h1>{resume.name}</h1>
            <p className="subtitle">{resume.title}</p>
          </div>
          <address className="contact">
            <a href={`mailto:${resume.email}`}>{resume.email}</a>
            <span>{resume.phone}</span>
            <span>{resume.location}</span>
          </address>
        </header>

        {/* PROFESSIONAL SUMMARY */}
        <section>
          <h2>Professional Summary</h2>
          <p className="summary">{resume.objective}</p>
        </section>

        {/* TEACHING EXPERIENCE */}
        <section>
          <h2>Teaching Experience</h2>
          {resume.experience.map((job, i) => (
            <div className="entry" key={i}>
              <div className="entry-header">
                <h3>{job.role}</h3>
                <span className="duration">{job.duration}</span>
              </div>
              <p className="institution">{job.institution}</p>
              <ul className="bullet-list">
                {job.highlights.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* EDUCATION */}
        <section>
          <h2>Education</h2>
          {resume.education.map((edu, i) => (
            <div className="entry edu-entry" key={i}>
              <div className="entry-header">
                <h3>{edu.degree}</h3>
                <span className="result">{edu.result}</span>
              </div>
              <p className="institution">{edu.institution}</p>
            </div>
          ))}
        </section>

        {/* SKILLS */}
        <section>
          <h2>Core Skills</h2>
          <ul className="skills-grid">
            {resume.skills.map((skill, i) => (
              <li key={i}>{skill}</li>
            ))}
          </ul>
        </section>

        {/* ADDITIONAL INFO */}
        <section>
          <h2>Additional Qualification</h2>
          <p className="summary">{resume.additional}</p>
        </section>

        {/* INTERESTS */}
        <section>
          <h2>Interests</h2>
          <p className="inline-list">{resume.interests.join(' • ')}</p>
        </section>

        {/* DECLARATION */}
        <section className="declaration">
          <h2>Declaration</h2>
          <p>{resume.declaration}</p>
          <div className="sign-off">
            <div className="qr-block">
              <QRCodeSVG
                value={RESUME_URL}
                size={68}
                level="M"
                marginSize={2}
                fgColor="#1e3a5f"
                bgColor="#ffffff"
                title="Scan to view online resume"
              />
              <div className="qr-meta">
                <p className="qr-label">Scan for online copy</p>
                <p className="qr-place">Place: Uluberia, Howrah</p>
              </div>
            </div>
            <div className="sig-line">
              <p className="sig-name">{resume.name}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
