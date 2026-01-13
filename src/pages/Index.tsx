import { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { openWorkspace } from "../lib/workspace";
import { EncryptionFlow } from "../components/EncryptionFlow";
import { useTheme } from "../lib/useTheme";
 import "../styles/index.css";
import { Shield, Lock, Eye, EyeOff, Key, Zap, Database, FileText, AlertCircle, Check, Github, Moon, Sun } from 'lucide-react';

function App() {
  const [key, setKey] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { toggle } = useTheme();
  // const [key, setKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  // const [error, setError] = useState('');
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.body.classList.remove('dark-mode');
    } else {
      document.body.classList.add('dark-mode');
    }
  }, [isDark]);

 async function submit(e: React.FormEvent) { 
  e.preventDefault();
   try {
    await openWorkspace(key);
    navigate("/editor");
  } catch {
    setError("Unable to open workspace. Invalid key.");
  }
}

  return (
    <div>
      {/* Navigation */}
      <nav className="navbar">
        <div className="navbar-content">
          <div className="navbar-logo">
            <div className="navbar-logo-icon">
              <Shield size={20} />
            </div>
            <span>EncryptedPad</span>
          </div>

          <div className="navbar-actions">
            {/* <button
              className="theme-btn"
              onClick={() => setIsDark(!isDark)}
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button> */}
            {/* <a
              href="https://github.com"
              className="github-btn"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a> */}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-badge">
            <Zap size={16} />
            <span>Zero-Knowledge Architecture</span>
          </div>

          <h1 className="hero-title">
            Your Notes,
            <span className="hero-title-gradient"> Encrypted </span>
            & Private
          </h1>

          <p className="hero-description">
            Military-grade encryption meets beautiful design. Take notes without compromising your privacy. No accounts, no tracking, just pure security.
          </p>

          <div className="hero-features">
            <div className="feature-item">
              <div className="feature-checkmark">✓</div>
              <span>Client-side encryption</span>
            </div>
            <div className="feature-item">
              <div className="feature-checkmark">✓</div>
              <span>No account needed</span>
            </div>
            <div className="feature-item">
              <div className="feature-checkmark">✓</div>
              <span>Zero tracking</span>
            </div>
          </div>
          {/* <form onSubmit={submit}>
            <input
              type="password"
              placeholder="Workspace key"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              required
            />
            <button type="submit">Open Secure Workspace</button>
          </form> */}
          {error && <p className="error">{error}</p>}

          {/* Auth Card */}
          {/* <div className="auth-card">
            <h2>Open Your Workspace</h2>
            <p>Enter your encryption key to access your secure notes</p>

            <form onSubmit={submit}>
              <div className="form-group">
                <Key className="form-icon" size={20} />
                <input
                  type={showKey ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Enter your workspace key"
                  value={key}
                  onChange={(e) => setKey(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="form-toggle"
                  onClick={() => setShowKey(!showKey)}
                  aria-label="Toggle password visibility"
                >
                  {showKey ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {error && (
                <div className="error-message">
                  <AlertCircle size={20} />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="submit-btn"
              >
                {isLoading ? 'Opening Workspace...' : 'Open Secure Workspace'}
              </button>
            </form>

            <p className="auth-footer">
              No accounts • No tracking • Military-grade encryption
            </p>
          </div> */}
        </div>
        <div className="auth-card">
            <h2>Open Your Workspace</h2>
            <p>Enter your encryption key to access your secure notes</p>

            <form onSubmit={submit}>
              <div className="form-group">
                <Key className="form-icon" size={20} />
                <input
                  type={showKey ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Enter your workspace key"
                  value={key}
                  onChange={(e) => setKey(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="form-toggle"
                  onClick={() => setShowKey(!showKey)}
                  aria-label="Toggle password visibility"
                >
                  {showKey ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {error && (
                <div className="error-message">
                  <AlertCircle size={20} />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="submit-btn"
              >
                {isLoading ? 'Opening Workspace...' : 'Open Secure Workspace'}
              </button>
            </form>

            <p className="auth-footer">
              No accounts • No tracking • Military-grade encryption
            </p>
          </div>

        {/* Right Image */}
        {/* <div className="hero-image">
          <div className="image-overlay"></div>
          <img
            src="https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Security and encryption"
            className="hero-img"
          />
          <div className="image-badge">
            <div className="image-badge-icon">
              <Lock size={24} />
            </div>
            <div className="image-badge-text">
              <h3>256-bit AES Encryption</h3>
              <p>Bank-level security for your notes</p>
            </div>
          </div>
        </div> */}
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Why Choose SecureNotes?</h2>
            <p className="section-subtitle">Privacy-first features designed for maximum security</p>
          </div>

          <div className="features-grid">
            {/* Feature 1 */}
            <div className="feature-card">
              <div className="feature-icon feature-icon-blue">
                <Lock size={28} />
              </div>
              <h3>Client-Side Encryption</h3>
              <p>Your notes are encrypted in your browser before they ever leave your device. We never see your data in plain text.</p>
            </div>

            {/* Feature 2 */}
            <div className="feature-card">
              <div className="feature-icon feature-icon-purple">
                <Shield size={28} />
              </div>
              <h3>Zero-Knowledge Architecture</h3>
              <p>We can't access your data even if we wanted to. Your encryption key never leaves your device.</p>
            </div>

            {/* Feature 3 */}
            <div className="feature-card">
              <div className="feature-icon feature-icon-green">
                <Database size={28} />
              </div>
              <h3>No Account Required</h3>
              <p>No email, no password, no personal data. Just enter your encryption key and start taking notes.</p>
            </div>

            {/* Feature 4 */}
            <div className="feature-card">
              <div className="feature-icon feature-icon-red">
                <AlertCircle size={28} />
              </div>
              <h3>No Tracking</h3>
              <p>Zero analytics, no cookies, no fingerprinting. Your privacy is our priority, not your data.</p>
            </div>

            {/* Feature 5 */}
            <div className="feature-card">
              <div className="feature-icon feature-icon-yellow">
                <FileText size={28} />
              </div>
              <h3>Rich Text Editor</h3>
              <p>Beautiful, intuitive editor with markdown support, syntax highlighting, and formatting options.</p>
            </div>

            {/* Feature 6 */}
            <div className="feature-card">
              <div className="feature-icon feature-icon-indigo">
                <Zap size={28} />
              </div>
              <h3>Lightning Fast</h3>
              <p>Optimized performance with instant sync and blazing-fast search across all your encrypted notes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Simple, secure, and transparent</p>
          </div>

          <div className="steps-grid">
            <div className="step">
              <div className="step-number step-number-blue">1</div>
              <h3>Enter Your Key</h3>
              <p>Choose a strong encryption key. This is your master password that encrypts all your notes.</p>
            </div>

            <div className="step">
              <div className="step-number step-number-purple">2</div>
              <h3>Write Securely</h3>
              <p>Create and edit notes. Everything is encrypted in real-time using AES-256 encryption.</p>
            </div>

            <div className="step">
              <div className="step-number step-number-green">3</div>
              <h3>Stay Private</h3>
              <p>Your encrypted notes are stored securely. Only you can decrypt them with your key.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section">
        <div className="section-container">
          <div className="trust-card">
            <div className="trust-card-content">
              <AlertCircle className="trust-icon" size={32} />
              <div className="trust-text">
                <h2>Important: No Password Recovery</h2>
                <p>SecureNotes uses true zero-knowledge encryption. This means:</p>
                <ul className="trust-list">
                  <li>
                    <span className="trust-list-bullet">•</span>
                    <span>We cannot recover your encryption key if you lose it</span>
                  </li>
                  <li>
                    <span className="trust-list-bullet">•</span>
                    <span>We cannot reset your password or decrypt your notes</span>
                  </li>
                  <li>
                    <span className="trust-list-bullet">•</span>
                    <span>Your data will be permanently inaccessible without your key</span>
                  </li>
                </ul>
                <p className="trust-text-final">Please store your encryption key securely!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <Shield size={24} />
            <span>EncryptedPad</span>
          </div>

          <p className="footer-copy">
            © 2026 EncryptedPad · Privacy-First Encrypted Notes
          </p>

          <div className="footer-links">
            <a href="#privacy">Privacy</a>
            <a href="#security">Security</a>
            <a href="#docs">Docs</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;