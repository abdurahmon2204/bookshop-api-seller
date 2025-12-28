import React, { useState } from 'react';
import './Contact.css'; 

function Contact() {
  const [formData, setFormData] = useState({
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form yuborildi:', formData);
    alert('Xabaringiz yuborildi! Tez orada siz bilan bog\'lanamiz.');
    
    setFormData({
      email: '',
      message: ''
    });
  };

  return (
    <div className="contact-container">
      <div className="contact-header">
        <h1>Contact Us for Any Issues</h1>
      </div>

      <div className="contact-form-container">
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="add your email"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="add your text..."
              rows="6"
              required
              className="form-textarea"
            />
          </div>

          <button type="submit" className="submit-btn">
            send
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;