import React from 'react';
import '../css/Footer.css';

const Footer = () => {
  // Número de WhatsApp (cámbialo por el tuyo)
  const numeroWhatsApp = '1234567890';
  const mensaje = 'Hola, me gustaría obtener más información sobre tus servicios.';
  const enlaceWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

  // Función para hacer scroll hacia arriba
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // desplazamiento suave
    });
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <h2 className="footer-logo">Brujería Mística</h2>

        <nav className="footer-nav">
          {/* Botón Inicio: vuelve arriba */}
          <a href="#inicio" onClick={(e) => { e.preventDefault(); scrollToTop(); }}>
            Inicio
          </a>

          {/* Botón Contacto: abre WhatsApp */}
          <a
            href={enlaceWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Contacto
          </a>
        </nav>

        <p className="footer-copy">
          &copy; 2025 Brujería Mística. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
