import React from 'react';

function Portfolio() {
  return (
    <div>
      <div className="section">
        <h2>About Me</h2>
        <p>
          Computer Science and Data Science student at Rutgers University with a
          passion for building software solutions. Currently maintaining a 3.85
          GPA and serving as a Mathematics Learning Assistant.
        </p>
        <p>
          <strong>Email:</strong> pathak.pratyush04@gmail.com<br />
          <strong>Phone:</strong> 469-847-8033<br />
          <strong>LinkedIn:</strong>{' '}
          <a
            href="https://linkedin.com/in/pratyushpthk"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/pratyushpthk
          </a>
        </p>
      </div>

      <div className="section">
        <h2>Education</h2>
        <h3>Rutgers University – New Brunswick</h3>
        <p>
          <strong>B.S. in Computer Science, B.A. in Data Science</strong> (Sep
          2023 – May 2027)
        </p>
        <ul>
          <li>Cumulative GPA: 3.85 / 4.0; Major GPA: 3.9 / 4.0</li>
          <li>Honors: Dean's List (All Semesters); SAS Excellence Scholarship</li>
          <li>
            Relevant Coursework: Data Structures, Software Engineering, Systems
            Programming, Data Science, Computer Architecture, Advanced Mathematics
          </li>
        </ul>
      </div>

      <div className="section">
        <h2>Experience</h2>
        <h3>Mathematics Learning Assistant</h3>
        <p>
          <strong>Rutgers University</strong> (Sep 2025 – Present)
        </p>
        <ul>
          <li>
            Lead weekly collaborative learning sessions for 20+ Precalculus
            students, focusing on algorithmic problem-solving and logical
            reasoning
          </li>
          <li>
            Developed targeted review packets and interactive problem-solving
            sessions based on student feedback
          </li>
          <li>
            Mentor peers in logic-based problem decomposition, simplifying complex
            mathematical concepts for diverse audiences
          </li>
        </ul>
      </div>

      <div className="section">
        <h2>Skills</h2>
        <p>
          <strong>Languages:</strong> Java, Python, JavaScript, C/C++, SQL,
          HTML/CSS
        </p>
        <p>
          <strong>Frameworks & Libraries:</strong> React, Flask, TensorFlow,
          Keras, Pandas, NumPy, JUnit, JavaFX, Matplotlib
        </p>
        <p>
          <strong>Databases:</strong> SQLite, PostgreSQL, MySQL
        </p>
        <p>
          <strong>Developer Tools:</strong> Git, Docker, Oracle Cloud, Linux, GDB,
          IntelliJ, VS Code, Eclipse
        </p>
      </div>
    </div>
  );
}

export default Portfolio;