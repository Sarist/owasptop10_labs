import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="animate-fadeIn">🛡️ OWASP Top 10 Interactive Labs</h1>
        <p className="hero-subtitle animate-fadeIn">
          Learn web security vulnerabilities through hands-on, interactive demonstrations
        </p>
      </div>

      <div className="labs-grid">
        <div
          className="lab-card animate-fadeIn"
          onClick={() => navigate("/sql-intro")}
          style={{ animationDelay: '0.1s' }}
        >
          <div className="lab-icon">💉</div>
          <h3>SQL Injection</h3>
          <p>
            Discover how attackers manipulate database queries to bypass authentication
            and access sensitive data. Practice real SQL injection techniques in a safe environment.
          </p>
          <div className="lab-meta">
            <span className="difficulty difficulty-beginner">Beginner</span>
            <span className="lab-status">Available</span>
          </div>
          <div className="lab-arrow">→</div>
        </div>

        <div className="lab-card lab-card-disabled">
          <div className="lab-icon">🔐</div>
          <h3>Broken Authentication</h3>
          <p>
            Learn about authentication vulnerabilities and session management flaws
            that allow attackers to compromise user accounts.
          </p>
          <div className="lab-meta">
            <span className="difficulty difficulty-intermediate">Intermediate</span>
            <span className="lab-status">Coming Soon</span>
          </div>
          <div className="lab-arrow">→</div>
        </div>

        <div className="lab-card lab-card-disabled">
          <div className="lab-icon">🔓</div>
          <h3>Sensitive Data Exposure</h3>
          <p>
            Understand how sensitive data can be exposed through weak encryption,
            insecure storage, and improper access controls.
          </p>
          <div className="lab-meta">
            <span className="difficulty difficulty-intermediate">Intermediate</span>
            <span className="lab-status">Coming Soon</span>
          </div>
          <div className="lab-arrow">→</div>
        </div>

        <div className="lab-card lab-card-disabled">
          <div className="lab-icon">🌐</div>
          <h3>Cross-Site Scripting (XSS)</h3>
          <p>
            Explore how malicious scripts can be injected into web pages to steal
            user data and hijack sessions.
          </p>
          <div className="lab-meta">
            <span className="difficulty difficulty-beginner">Beginner</span>
            <span className="lab-status">Coming Soon</span>
          </div>
          <div className="lab-arrow">→</div>
        </div>
      </div>

      <div className="info-section">
        <div className="info-card">
          <h3>📚 About OWASP Top 10</h3>
          <p>
            The OWASP Top 10 is a standard awareness document for developers and web application
            security. It represents a broad consensus about the most critical security risks to
            web applications.
          </p>
          <a
            href="https://owasp.org/www-project-top-ten/"
            target="_blank"
            rel="noopener noreferrer"
            className="info-link"
          >
            Learn More at OWASP.org →
          </a>
        </div>
      </div>
    </div>
  );
}
