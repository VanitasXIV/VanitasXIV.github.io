import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './App.css';
import emailjs from '@emailjs/browser';

// Inicializar EmailJS
emailjs.init('n3ae1viCM1iZ2_2OK');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);