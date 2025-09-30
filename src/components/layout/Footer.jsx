import React from 'react';
import { FaWhatsapp, FaPhone, FaEnvelope, FaInstagram, FaFacebook, FaTiktok, FaLinkedin } from 'react-icons/fa';
import './Footer.css';
import logo from '/src/assets/img/logo-heyvet.webp'; // Asegúrate de tener esta imagen

const Footer = () => {
  return (
    <footer className="heyvet-footer">
      <div className="footer-container">
        {/* Logo */}
        <div className="footer-logo">
          <a href="/">
            <img src={logo} alt="HeyVet Logo" />
          </a>
          <p>@2024 HeyVet</p>
        </div>

        {/* Columnas de enlaces */}
        <div className="footer-columns">
          {/* Columna 1: Sobre nosotros */}
          <div className="footer-column">
            <h3>Sobre nosotros</h3>
            <ul>
              <li><a href="/sobre-nosotros">Sobre nosotros</a></li>
              <li><a href="/nuestras-clinicas">Nuestras clínicas</a></li>
              <li><a href="/nuestros-doctores">Nuestros doctores</a></li>
              <li><a href="/unete-a-heyvet">Únete a HeyVet</a></li>
            </ul>
          </div>

          {/* Columna 2: Servicios */}
          <div className="footer-column">
            <h3>Servicios</h3>
            <ul>
              <li><a href="/servicios">Nuestros servicios</a></li>
              <li><a href="/app-heyvet">APP HeyVet</a></li>
            </ul>
          </div>

          {/* Columna 3: Membresías */}
          <div className="footer-column">
            <h3>Membresías</h3>
            <ul>
              <li><a href="/membresias">Membresías</a></li>
              <li><a href="/hey24/7">Hey24/7</a></li>
            </ul>
          </div>

          {/* Columna 4: Legal */}
          <div className="footer-column">
            <h3>Legal</h3>
            <ul>
              <li><a href="/politica-de-privacidad">Política de privacidad</a></li>
              <li><a href="/terminos-y-condiciones">Términos y condiciones</a></li>
              <li><a href="/libro-de-reclamaciones">Libro de reclamaciones</a></li>
            </ul>
          </div>

          {/* Columna 5: Contacto */}
          <div className="footer-column">
            <h3>Conversa con nosotros</h3>
            <ul className="contact-info">
              <li><FaPhone /> (01) 628-2000</li>
              <li><FaWhatsapp /> <a href="https://wa.me/51955785805">+51 955-785-805</a></li>
              <li><FaEnvelope /> <a href="mailto:hola@heyvet.pe">hola@heyvet.pe</a></li>
            </ul>
          </div>

          {/* Columna 6: Redes sociales */}
          <div className="footer-column">
            <h3>Síguenos</h3>
            <div className="social-icons">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FaInstagram />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FaFacebook />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
                <FaTiktok />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>© 2025 Idat  Parcial Definitivo.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;