import React from 'react';
import '../css/pagina.css';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import amarresImg from '../img/amarres.jpg';
import amarreSeImg from '../img/amarreSe.jpg';
import dineroImg from '../img/dinero.jpg';
import limpiezaImg from '../img/limpieza.jpg';

const servicios = [
  {
    titulo: "Amarres de Amor",
    descripcion:
      "A través de la fe, la luz espiritual y la guía de energías positivas, trabajaremos para armonizar los caminos del amor. Mi misión no es forzar ni manipular, sino ayudarte a reconectar con esa persona especial desde un espacio de claridad y respeto. No realizo trabajos que dañen, dividan o interfieran con la voluntad de otros. Lo que buscamos juntos es restaurar el equilibrio, sanar vínculos y abrir las puertas del reencuentro. Todo es posible cuando se trabaja con conciencia, intención pura y experiencia espiritual.",
    mensajeWhatsapp:
      "Hola, estoy interesado(a) en una consulta sobre reconexión amorosa.",
    imagen: amarresImg,
  },
  {
    titulo: "Amarres Sexuales",
    descripcion:
      "¿Sientes que tu pareja se aleja cada día más? ¿Sospechas que podría estar interesada en otra persona? A través de los amarres de amor, es posible fortalecer y mejorar la relación con tu ser amado. Permítenos ayudarte y asesorarte para que puedas recuperar la paz y la armonía en tu vida amorosa.Mediante rituales espirituales y técnicas ancestrales, podemos reavivar la pasión y el amor en tu relación, logrando que esa persona especial regrese a ti con sinceridad y compromiso. Este proceso consta de diferentes etapas que deben ser guiadas por un experto en ciencias ocultas y magia del amor. Un amarre, realizado correctamente, puede ayudarte a recuperar tu relación sin causar daño alguno",
    mensajeWhatsapp: "Hola, quisiera información sobre amarres de amor.",
    imagen: amarreSeImg,
  },
  {
    titulo: "Limpieza Espiritual",
    descripcion:
      "¿Sientes que nada te fluye? ¿Notas bloqueos en tu entorno, problemas constantes y que el dinero no te alcanza? Es posible que tu energía esté desequilibrada. A través de una limpieza espiritual, puedes armonizar tu aura, equilibrar tus chakras y abrir los caminos para atraer todo lo positivo a tu vida: prosperidad, salud, amor y paz interior.Si deseas recuperar tu bienestar y energía vital, comunícate conmigo. Juntos trabajaremos para eliminar las cargas negativas y devolverte el equilibrio que necesitas",    mensajeWhatsapp:
      "Hola, me gustaría una limpieza espiritual para equilibrar mi energía.",
    imagen: dineroImg,
  },
  {
    titulo: "Protección Energética",
    descripcion:
      "¿Sientes que hay personas a tu alrededor que te roban la energía, te envidian o solo traen conflictos a tu vida? A veces, sin darnos cuenta, permitimos la cercanía de personas con malas intenciones que bloquean nuestro crecimiento personal, emocional o espiritual. A través de rituales de protección y alejamiento, podemos ayudarte a limpiar tu entorno, cortar energías negativas y alejar a quienes no aportan nada bueno a tu vida.Es momento de proteger tu paz y rodearte solo de lo que te hace bien. Si sientes que alguien te está afectando, comunícate conmigo y trabajaremos en liberarte de esas malas vibras",
    mensajeWhatsapp: "Hola, necesito protección contra energías negativas.",
    imagen: limpiezaImg,
  },
];

const PaginaPrincipal = () => {
  return (
    <div>
      <Header />
      <div className="contenedor-principal">
        <div className="contenedor-cards">
          {servicios.map((servicio, index) => (
            <div className="tarjeta-servicio" key={index}>
              {/* Imagen a la izquierda */}
              <div className="imagen-contenedor">
                <img
                  src={servicio.imagen}
                  alt={servicio.titulo}
                  className="imagen-servicio"
                />
              </div>

              {/* Contenido textual a la derecha */}
              <div className="contenido-servicio">
                <h2 className="titulo-servicio">{servicio.titulo}</h2> {/* Recuadro rojo */}
                <p className="descripcion-servicio">{servicio.descripcion}</p> {/* Recuadro verde */}
                <a
                  className="boton-amarre"
                  href={`https://wa.me/1234567890?text=${encodeURIComponent(
                    servicio.mensajeWhatsapp
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Haz clic para obtener un amarre gratis
                </a> {/* Recuadro negro */}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PaginaPrincipal;
