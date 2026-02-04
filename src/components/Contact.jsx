import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [messages, setMessages] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error cuando el usuario empieza a escribir
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: false }));
    }
  };

  const showMessage = (text, color = 'red') => {
    const newMessage = { id: Date.now(), text, color };
    setMessages(prev => [...prev, newMessage]);
    
    setTimeout(() => {
      setMessages(prev => prev.filter(msg => msg.id !== newMessage.id));
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const { email, message } = formData;
    const newErrors = {};

    if (!email && !message) {
      newErrors.email = true;
      newErrors.message = true;
      showMessage('Please fill in the required inputs');
      setErrors(newErrors);
      return;
    }

    if (!email) {
      newErrors.email = true;
      showMessage("Oops Email can't be empty");
      setErrors(newErrors);
      return;
    }

    if (!message) {
      newErrors.message = true;
      showMessage('Please provide a message');
      setErrors(newErrors);
      return;
    }

    try {
      await emailjs.sendForm(
        'service_rvlqach',
        'template_d32ix5s',
        formRef.current,
        'lD25U1N6WN3XbKSFV'
      );
      
      setErrors({ email: 'success', message: 'success' });
      showMessage('Message sent successfully', 'green');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => {
        setErrors({});
      }, 3000);
    } catch (error) {
      showMessage('Error sending message. Please try again.');
    }
  };

  return (
    <div id="contact-me" className="contact-section contact-wrapper">
      <div className="fake-big">@</div>
      
      <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
        <div className="contact-heading">
          <div id="header">
            <h2>Contact me</h2>
          </div>
          <p>
            I'm interested in freelance opportunities – especially ambitious or
            large projects that allow me to improve as a professional. However,
            if you have other request or question, don't hesitate to use the form.
          </p>
        </div>
        
        <div className="form-input-wrapper">
          <div className={`form-input-group ${errors.name ? 'error' : ''} ${errors.name === 'success' ? 'success' : ''}`}>
            <input
              type="text"
              placeholder="Name"
              name="name"
              className="name"
              value={formData.name}
              onChange={handleChange}
            />
            <span></span>
          </div>
          <div className={`form-input-group ${errors.email ? 'error' : ''} ${errors.email === 'success' ? 'success' : ''}`}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="email"
              value={formData.email}
              onChange={handleChange}
            />
            <span></span>
          </div>
        </div>
        
        <div className={`form-input-group ${errors.subject ? 'error' : ''} ${errors.subject === 'success' ? 'success' : ''}`}>
          <input
            type="text"
            placeholder="Subject"
            className="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
          />
          <span></span>
        </div>
        
        <div className={`form-input-group ${errors.message ? 'error' : ''} ${errors.message === 'success' ? 'success' : ''}`}>
          <textarea
            placeholder="Message"
            className="textarea"
            name="message"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
          <span></span>
        </div>
        
        <div className="message">
          {messages.map(msg => (
            <div
              key={msg.id}
              className="message-content"
              style={{ backgroundColor: msg.color }}
            >
              {msg.text}
            </div>
          ))}
        </div>
        
        <button type="submit" className="contact-button submit-button">
          <div>
            <span className="bg"></span>
            <span className="base"></span>
            <span className="text">Send Message</span>
          </div>
        </button>
      </form>

      <div className="google-map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d264919.2821578493!2d-58.66665618689534!3d-34.568354433116504!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses-419!2sar!4v1736250966839!5m2!1ses-419!2sar"
          width="600"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Map"
        ></iframe>
        <div className="map-content">
          <p>Ivan Gonzalo Gomez</p>
          <span>
            Argentina, Buenos Aires <br />
            San Martin <br />
          </span>
          <span>@: ivangonzalogomez@gmail.com</span>
        </div>
      </div>
    </div>
  );
};

export default Contact;