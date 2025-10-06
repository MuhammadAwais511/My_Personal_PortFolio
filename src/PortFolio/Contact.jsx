import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState({ show: false, type: '', message: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const showAlert = (type, message) => {
    setAlert({ show: true, type, message });
    setTimeout(() => {
      setAlert({ show: false, type: '', message: '' });
    }, 5000);
  };

  // Direct form submission to Formspree
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.message) {
      showAlert('error', 'Please fill in all fields');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      showAlert('error', 'Please enter a valid email address');
      return;
    }

    setIsLoading(true);

    try {
      // Formspree will handle the submission and email you directly
      // No API keys needed!
      const response = await fetch('https://formspree.io/f/mjvnyyov', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New message from ${formData.name} - Portfolio`
        }),
      });

      if (response.ok) {
        showAlert('success', 'Message sent successfully! I\'ll get back to you soon.');
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          message: ''
        });
      } else {
        throw new Error('Failed to send message');
      }

    } catch (error) {
      console.error('Form submission error:', error);
      showAlert('error', 'Failed to send message. Please email me directly using the button below.');
    } finally {
      setIsLoading(false);
    }
  };

  // Direct email fallback
  const directEmail = () => {
    const subject = "Portfolio Contact - Let's Work Together";
    const body = `Hello Awais,\n\nI would like to get in touch with you regarding...\n\nBest regards,\n[Your Name]`;
    
    window.location.href = `mailto:muhammadawaisali@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  // Quick contact with pre-filled message
  const quickContact = (type) => {
    const subjects = {
      project: 'Project Collaboration Inquiry',
      hire: 'Freelance Work Opportunity',
      chat: 'Let\'s Connect and Chat'
    };
    
    const bodies = {
      project: `Hello Awais,\n\nI have a project in mind that I think you'd be perfect for. Let's discuss the details!\n\nProject Overview:\n[Brief description]\n\nBudget: [Your budget]\nTimeline: [Your timeline]\n\nLooking forward to your response!\n\nBest regards,\n[Your Name]`,
      
      hire: `Hello Awais,\n\nI came across your portfolio and I'm impressed with your work. I have a freelance opportunity that might interest you.\n\nRole: [Position/Role]\nDuration: [Project duration]\nBudget: [Compensation]\n\nWould you be available for a discussion?\n\nBest regards,\n[Your Name]`,
      
      chat: `Hello Awais,\n\nI really liked your portfolio and would love to connect with you. Let's have a chat sometime!\n\nBest regards,\n[Your Name]`
    };

    window.location.href = `mailto:muhammadawaisali@gmail.com?subject=${encodeURIComponent(subjects[type])}&body=${encodeURIComponent(bodies[type])}`;
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-header">
          <h2 className="contact-title">Get In Touch</h2>
          <p className="contact-subtitle">
            Ready to bring your ideas to life? Let's discuss your project and create something extraordinary together.
          </p>
        </div>

        {/* Alert Message */}
        {alert.show && (
          <div className={`alert ${alert.type}`}>
            <span className="alert-icon">
              {alert.type === 'success' ? '✅' : '❌'}
            </span>
            {alert.message}
          </div>
        )}

        <div className="contact-content">
          {/* Contact Form */}
          <div className="form-section">
            <h3 className="form-title">Send Me a Message</h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
                <span className="input-icon">👤</span>
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
                <span className="input-icon">📧</span>
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Tell me about your project, ideas, or just say hello!..."
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                ></textarea>
                <span className="input-icon">💬</span>
              </div>

              <button 
                type="submit" 
                className="submit-btn"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="loading-spinner"></span>
                    Sending Message...
                  </>
                ) : (
                  <>
                    <span className="btn-icon">🚀</span>
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Quick Contact Options */}
          <div className="quick-contact-section">
            <h3 className="quick-title">Quick Connect</h3>
            
            <div className="quick-options">
              <div className="quick-card" onClick={() => quickContact('project')}>
                <div className="quick-icon">💼</div>
                <div className="quick-content">
                  <h4>Start a Project</h4>
                  <p>Have an idea? Let's build it together</p>
                </div>
                <span className="quick-arrow">→</span>
              </div>

              <div className="quick-card" onClick={() => quickContact('hire')}>
                <div className="quick-icon">⭐</div>
                <div className="quick-content">
                  <h4>Hire Me</h4>
                  <p>Looking for a developer? Let's talk</p>
                </div>
                <span className="quick-arrow">→</span>
              </div>

              <div className="quick-card" onClick={() => quickContact('chat')}>
                <div className="quick-icon">💬</div>
                <div className="quick-content">
                  <h4>Just Chat</h4>
                  <p>Want to connect? Say hello!</p>
                </div>
                <span className="quick-arrow">→</span>
              </div>
            </div>

            {/* Direct Contact Info */}
            <div className="direct-contact">
              <h4>Direct Contact</h4>
              <div className="contact-info">
                <div className="info-item">
                  <span className="info-icon">📧</span>
                  <span>muhammadawaisali@gmail.com</span>
                </div>
                <div className="info-item">
                  <span className="info-icon">📍</span>
                  <span>Based in Pakistan</span>
                </div>
                <div className="info-item">
                  <span className="info-icon">⚡</span>
                  <span>Response within 24 hours</span>
                </div>
              </div>
              
              <button className="direct-email-btn" onClick={directEmail}>
                <span className="btn-icon">📨</span>
                Open Email Directly
              </button>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="social-links">
          <p>Or connect with me on:</p>
          <div className="social-buttons">
            <a href="https://github.com/MuhammadAwais511/My-TextUtils-App" target="_blank" rel="noopener noreferrer" className="social-btn">
              <span>GitHub</span>
            </a>
            <a href="https://linkedin.com/in/awaisali" target="_blank" rel="noopener noreferrer" className="social-btn">
              <span>LinkedIn</span>
            </a>
            <a href="https://instagram.com/awaisali" target="_blank" rel="noopener noreferrer" className="social-btn">
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;