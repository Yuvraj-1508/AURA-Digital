import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', budget: '', message: '' });
      // Reset success state after a few seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="section" style={{ overflow: 'visible' }}>
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-subtitle" style={{ background: 'linear-gradient(90deg, var(--secondary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>LET'S COLLABORATE</span>
            <h2>Ready to build something amazing?</h2>
            <p>
              Whether you have a fully formed idea or want to discuss initial possibilities, get in touch. We typically respond to all inquiries within one business day.
            </p>

            <div className="contact-methods">
              <div className="contact-method-item">
                <div className="contact-method-icon">
                  <Mail size={20} />
                </div>
                <div className="contact-method-text">
                  <h4>Email Us</h4>
                  <p>hello@auradigital.com</p>
                </div>
              </div>

              <div className="contact-method-item">
                <div className="contact-method-icon">
                  <Phone size={20} />
                </div>
                <div className="contact-method-text">
                  <h4>Call Us</h4>
                  <p>+1 (555) 382-9104</p>
                </div>
              </div>

              <div className="contact-method-item">
                <div className="contact-method-icon">
                  <MapPin size={20} />
                </div>
                <div className="contact-method-text">
                  <h4>Visit Us</h4>
                  <p>London, United Kingdom</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card contact-form-container">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input 
                  type="text" 
                  name="name" 
                  id="form-name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder=" " 
                  className="form-input" 
                  required 
                />
                <label htmlFor="form-name" className="form-label">Full Name</label>
              </div>

              <div className="form-group">
                <input 
                  type="email" 
                  name="email" 
                  id="form-email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder=" " 
                  className="form-input" 
                  required 
                />
                <label htmlFor="form-email" className="form-label">Email Address</label>
              </div>

              <div className="form-group">
                <select 
                  name="budget" 
                  id="form-budget" 
                  value={formData.budget}
                  onChange={handleChange}
                  className="form-input" 
                  style={{ color: formData.budget ? 'var(--text-primary)' : 'var(--text-muted)', appearance: 'none', background: 'transparent' }}
                >
                  <option value="" disabled style={{ background: 'var(--bg-surface-solid)' }}>Project Budget Range</option>
                  <option value="under-10k" style={{ background: 'var(--bg-surface-solid)' }}>Under $10,000</option>
                  <option value="10k-25k" style={{ background: 'var(--bg-surface-solid)' }}>$10,000 - $25,000</option>
                  <option value="25k-50k" style={{ background: 'var(--bg-surface-solid)' }}>$25,000 - $50,000</option>
                  <option value="above-50k" style={{ background: 'var(--bg-surface-solid)' }}>$50,000+</option>
                </select>
                <label htmlFor="form-budget" className="form-label" style={{ top: formData.budget ? '-1.2rem' : '0.8rem', fontSize: formData.budget ? '0.8rem' : '1rem', color: formData.budget ? 'var(--secondary)' : 'var(--text-muted)' }}>Project Budget</label>
              </div>

              <div className="form-group">
                <textarea 
                  name="message" 
                  id="form-message" 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder=" " 
                  className="form-input form-input-message" 
                  required
                ></textarea>
                <label htmlFor="form-message" className="form-label">Describe your project</label>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ width: '100%', border: 'none' }}
                disabled={loading}
              >
                {loading ? (
                  <span>Sending inquiry...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Interactive Toast Notification */}
      {submitted && (
        <div className="toast">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <Check size={20} style={{ color: 'var(--secondary)' }} />
            <span>Message sent successfully! We'll reply within 24 hours.</span>
          </div>
        </div>
      )}
    </section>
  );
}
