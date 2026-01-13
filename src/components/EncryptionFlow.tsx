export function EncryptionFlow() {
  return (
    <section className="encryption-flow">
      <h2>How Encryption Works</h2>

      <div className="flow">
        <div className="step">
          <span>🧠</span>
          <h3>Your Device</h3>
          <p>Your key is processed locally.</p>
        </div>

        <div className="arrow">→</div>

        <div className="step">
          <span>🔐</span>
          <h3>Encryption</h3>
          <p>Notes are encrypted in your browser.</p>
        </div>

        <div className="arrow">→</div>

        <div className="step">
          <span>☁️</span>
          <h3>Storage</h3>
          <p>Only encrypted data is stored.</p>
        </div>
      </div>

      <p className="encryption-note">
        Decryption happens only on your device.
      </p>
    </section>
  );
}
