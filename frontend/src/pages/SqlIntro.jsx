import { useNavigate } from "react-router-dom";
import "./SqlIntro.css";

export default function SqlIntro() {
  const navigate = useNavigate();

  return (
    <div className="sql-intro-container">
      <div className="intro-header">
        <h1 className="animate-fadeIn">💉 What is SQL Injection?</h1>
        <p className="intro-subtitle animate-fadeIn">
          Understanding one of the most dangerous web application vulnerabilities
        </p>
      </div>

      <div className="content-grid">
        <div className="content-card animate-fadeIn" style={{ animationDelay: '0.1s' }}>
          <h2>🎯 Overview</h2>
          <p>
            SQL Injection is a code injection technique that exploits security vulnerabilities
            in an application's database layer. Attackers can manipulate SQL queries by injecting
            malicious code through user input fields.
          </p>
          <p>
            This vulnerability occurs when user input is not properly sanitized or validated,
            allowing attackers to:
          </p>
          <ul>
            <li>Bypass authentication mechanisms</li>
            <li>Access, modify, or delete sensitive data</li>
            <li>Execute administrative operations on the database</li>
            <li>In some cases, issue commands to the operating system</li>
          </ul>
        </div>

        <div className="content-card animate-fadeIn" style={{ animationDelay: '0.2s' }}>
          <h2>⚠️ Real-World Impact</h2>
          <div className="impact-stats">
            <div className="stat-item">
              <div className="stat-number">#1</div>
              <div className="stat-label">Most Critical Web Vulnerability</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">65%</div>
              <div className="stat-label">Of Data Breaches Involve SQL Injection</div>
            </div>
          </div>
          <p>
            SQL injection has been responsible for some of the largest data breaches in history,
            affecting millions of users and costing organizations billions of dollars.
          </p>
        </div>

        <div className="content-card animate-fadeIn" style={{ animationDelay: '0.3s' }}>
          <h2>🔍 How It Works</h2>
          <p>Consider this vulnerable SQL query:</p>
          <pre className="code-example">
            <code>SELECT * FROM users WHERE email = '<span className="highlight-vulnerable">[USER_INPUT]</span>' AND password = '<span className="highlight-vulnerable">[PASSWORD]</span>'</code>
          </pre>
          <p>An attacker can input:</p>
          <pre className="code-example">
            <code className="attack-code">' OR 1=1--</code>
          </pre>
          <p>This transforms the query into:</p>
          <pre className="code-example">
            <code>SELECT * FROM users WHERE email = '<span className="highlight-attack">' OR 1=1--</span>' AND password = '...'</code>
          </pre>
          <p>
            The <code>OR 1=1</code> condition is always true, and <code>--</code> comments out
            the rest of the query, bypassing authentication!
          </p>
        </div>
      </div>

      <div className="cta-section">
        <div className="cta-card">
          <h2>Ready to Practice?</h2>
          <p>
            Try your hand at SQL injection in our interactive banking simulation.
            Learn how attackers exploit these vulnerabilities in a safe, controlled environment.
          </p>
          <button
            className="cta-button"
            onClick={() => navigate("/sql-lab")}
          >
            Start SQL Injection Lab →
          </button>
        </div>
      </div>

      <div className="content-grid">
        <div className="content-card animate-fadeIn" style={{ animationDelay: '0.4s' }}>
          <h2>📚 Learn More</h2>
          <div className="resource-grid">
            <a
              href="https://portswigger.net/web-security/sql-injection"
              target="_blank"
              rel="noopener noreferrer"
              className="resource-item"
            >
              <span className="resource-icon">🎓</span>
              <div>
                <strong>PortSwigger Academy</strong>
                <p>Comprehensive SQL injection tutorial</p>
              </div>
            </a>
            <a
              href="https://owasp.org/www-community/attacks/SQL_Injection"
              target="_blank"
              rel="noopener noreferrer"
              className="resource-item"
            >
              <span className="resource-icon">📖</span>
              <div>
                <strong>OWASP Documentation</strong>
                <p>Official SQL injection guide</p>
              </div>
            </a>
            <a
              href="https://portswigger.net/web-security/sql-injection/cheat-sheet"
              target="_blank"
              rel="noopener noreferrer"
              className="resource-item"
            >
              <span className="resource-icon">📄</span>
              <div>
                <strong>SQL Injection Cheat Sheet</strong>
                <p>Quick reference for techniques</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
