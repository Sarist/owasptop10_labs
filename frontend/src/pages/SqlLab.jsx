import { useState } from "react";
import "./SqlLab.css";

export default function SqlLab() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showHints, setShowHints] = useState(false);

  async function login() {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/sql-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Error:", error);
      setResult({
        auth: "FAILED",
        reason: "Connection error - make sure backend is running",
        logs: ["❌ Failed to connect to backend server"]
      });
    } finally {
      setLoading(false);
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      login();
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="sql-lab-container">
      <div className="lab-header">
        <h1>🏦 SQL Injection Lab - Secure Bank</h1>
        <p className="lab-subtitle">
          Try to bypass the authentication system using SQL injection techniques
        </p>
      </div>

      <div className="lab-content">
        {/* Left Side - Banking Interface */}
        <div className="bank-section">
          <div className="bank-card">
            <div className="bank-header">
              <div className="bank-logo">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <rect width="40" height="40" rx="8" fill="url(#gradient)" />
                  <path d="M20 10L28 16V30H12V16L20 10Z" fill="white" opacity="0.9" />
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="40" y2="40">
                      <stop stopColor="#4F46E5" />
                      <stop offset="1" stopColor="#7C3AED" />
                    </linearGradient>
                  </defs>
                </svg>
                <div>
                  <h2>SECURE BANK</h2>
                  <p className="bank-tagline">You can trust us with your money</p>
                </div>
              </div>
            </div>

            {!result || result.auth === "FAILED" ? (
              <div className="login-form animate-fadeIn">
                <div className="form-group">
                  <label htmlFor="email">Username</label>
                  <input
                    id="email"
                    type="text"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyPress={handleKeyPress}
                    autoComplete="off"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyPress={handleKeyPress}
                    autoComplete="off"
                  />
                </div>

                <button
                  className="login-button"
                  onClick={login}
                  disabled={loading}
                >
                  {loading ? "Logging in..." : "Log in"}
                </button>

                {result && result.auth === "FAILED" && (
                  <div className="error-message animate-fadeIn">
                    <span>❌</span>
                    <div>
                      <strong>Login Failed</strong>
                      <p>{result.reason}</p>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="success-view animate-fadeIn">
                <div className="success-header">
                  <div className="success-icon">✓</div>
                  <div>
                    <h3>Welcome back, {result.user.name}!</h3>
                    <p className="user-email">{result.user.email}</p>
                  </div>
                </div>

                <div className="balance-card">
                  <p className="balance-label">Current Balance</p>
                  <h2 className="balance-amount">${result.user.balance.toLocaleString()}</h2>
                  <p className="account-number">Account: {result.user.accountNumber}</p>
                </div>

                <button className="transfer-button">
                  Initiate a transfer
                </button>

                {result.isVulnerable && (
                  <div className="vulnerability-alert">
                    <span>⚠️</span>
                    <div>
                      <strong>Security Breach Detected!</strong>
                      <p>You successfully bypassed authentication using {result.attackType}</p>
                    </div>
                  </div>
                )}

                <button
                  className="logout-button"
                  onClick={() => {
                    setResult(null);
                    setEmail("");
                    setPassword("");
                  }}
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Side - Technical Details */}
        <div className="technical-section">
          <div className="help-section">
            <button
              className="hints-toggle"
              onClick={() => setShowHints(!showHints)}
            >
              {showHints ? "Hide Hints" : "Need Help? 💡"}
            </button>

            {showHints && (
              <div className="hints-content animate-fadeIn">
                <h4>SQL Injection Hints</h4>
                <ul>
                  <li>Try using <code>' OR 1=1--</code> in the username field</li>
                  <li>The <code>--</code> comments out the rest of the SQL query</li>
                  <li>Learn more at <a href="https://portswigger.net/web-security/sql-injection" target="_blank" rel="noopener noreferrer">PortSwigger Academy</a></li>
                </ul>
              </div>
            )}
          </div>

          {/* Real-time Backend Code Viewer */}
          <div className="backend-viewer animate-fadeIn">
            <div className="backend-header">
              <h3>🔍 How Backend Sees Your Input</h3>
              <p className="backend-subtitle">Real-time code representation</p>
            </div>
            
            <div className="code-block">
              <div className="code-line">
                <span className="code-keyword">const</span> <span className="code-variable">query</span> <span className="code-operator">=</span> <span className="code-string">`</span>
              </div>
              <div className="code-line">
                <span className="code-indent"></span><span className="code-keyword">SELECT</span> <span className="code-operator">*</span> <span className="code-keyword">FROM</span> <span className="code-variable">users</span>
              </div>
              <div className="code-line">
                <span className="code-indent"></span><span className="code-keyword">WHERE</span> <span className="code-variable">email</span> <span className="code-operator">=</span> <span className="code-string">'</span><span className="user-input">{email || '(empty)'}</span><span className="code-string">'</span>
              </div>
              <div className="code-line">
                <span className="code-indent"></span><span className="code-keyword">AND</span> <span className="code-variable">password</span> <span className="code-operator">=</span> <span className="code-string">'</span><span className="user-input">{password || '(empty)'}</span><span className="code-string">'</span>
              </div>
              <div className="code-line">
                <span className="code-string">`</span><span className="code-operator">;</span>
              </div>
            </div>

            <div className="code-info">
              <p className="info-text">
                💡 <strong>Notice:</strong> Your input is directly concatenated into the SQL query without sanitization. Try entering <code className="inline-code">' OR '1'='1</code> to see how it affects the query!
              </p>
            </div>
          </div>

          {result && (
            <>
              <div className="tech-card animate-slideInRight">
                <div className="tech-header">
                  <h3>📝 Generated SQL Query</h3>
                  <button
                    className="copy-button"
                    onClick={() => copyToClipboard(result.generatedQuery)}
                    title="Copy to clipboard"
                  >
                    📋
                  </button>
                </div>
                <pre className="sql-query">
                  <code>{result.generatedQuery}</code>
                </pre>
                {result.isVulnerable && (
                  <div className="vulnerability-tag">
                    ⚠️ Vulnerable to SQL Injection
                  </div>
                )}
              </div>

              <div className="tech-card animate-slideInRight" style={{ animationDelay: '0.1s' }}>
                <h3>📊 Application Logs</h3>
                <div className="logs-container">
                  {result.logs.map((log, index) => (
                    <div key={index} className="log-entry">
                      {log}
                    </div>
                  ))}
                </div>
              </div>

              {result.querySteps && (
                <div className="tech-card animate-slideInRight" style={{ animationDelay: '0.2s' }}>
                  <h3>🔍 Query Execution Steps</h3>
                  <div className="steps-container">
                    {result.querySteps.map((step, index) => (
                      <div key={index} className="step-item">
                        <div className="step-number">{step.step}</div>
                        <div className="step-content">
                          <strong>{step.description}</strong>
                          <p>{step.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="resources-card">
                <h4>📚 Learning Resources</h4>
                <div className="resource-links">
                  <a
                    href="https://portswigger.net/web-security/sql-injection"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-link"
                  >
                    <span>🎓</span>
                    <div>
                      <strong>PortSwigger SQL Injection</strong>
                      <p>Complete guide to SQL injection</p>
                    </div>
                  </a>
                  <a
                    href="https://portswigger.net/web-security/sql-injection/cheat-sheet"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-link"
                  >
                    <span>📄</span>
                    <div>
                      <strong>SQL Injection Cheat Sheet</strong>
                      <p>Quick reference for SQL injection techniques</p>
                    </div>
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
