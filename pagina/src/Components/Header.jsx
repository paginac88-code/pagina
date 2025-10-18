import React from 'react';
import { Phone, Menu } from 'lucide-react';
import '../css/Header.css';

const Header = () => {
  // Número de WhatsApp (cámbialo por el tuyo real)
  const numeroWhatsApp = '1234567890';

  // Mensaje automático opcional
  const mensaje = 'Hola, me gustaría más información sobre tus servicios.';

  // Enlace completo de WhatsApp
  const enlaceWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

  return (
    <header className="header">
      {/* Título que lleva a WhatsApp */}
      <a href={enlaceWhatsApp} target="_blank" rel="noopener noreferrer" className="logo">
        Brujería Mística
      </a>

      <nav className="nav">
        {/* Botón de contacto que también lleva a WhatsApp */}
        <a
          href={enlaceWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="contacto"
        >
          <Phone size={18} />
          <span>Contacto</span>
        </a>
      </nav>

      <div className="menu-icon">
        <Menu size={24} />
      </div>
    </header>
  );
};

export default Header;
