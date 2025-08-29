import React from "react";
import "./ConoceMas.css";

export default function ConoceMas() {
  return (
    <div className="conoce-container">
      <h1>Conoce Más sobre Nuestro Software</h1>
      <div className="cards">
        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            alt="Desarrollo de Software"
          />
          <h2>Desarrollo</h2>
          <p>
            Creamos aplicaciones innovadoras con las mejores prácticas en
            programación y arquitectura de software.
          </p>
        </div>

        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
            alt="Tecnología e innovación"
          />
          <h2>Innovación</h2>
          <p>
            Incorporamos inteligencia artificial, nube y nuevas tecnologías para
            potenciar tus proyectos.
          </p>
        </div>

        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1525182008055-f88b95ff7980"
            alt="Soporte Técnico"
          />
          <h2>Soporte</h2>
          <p>
            Brindamos asistencia técnica y mantenimiento continuo para garantizar
            el éxito de tu software.
          </p>
        </div>
      </div>

      {/* Footer de contacto */}
      <footer className="footer">
        <h2>Contáctanos</h2>
        <p>📧 contacto@tusoftware.com</p>
        <p>📍 Medellín, Colombia</p>
        <p>📞 +57 300 123 4567</p>
        <div className="redes">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            🌐 Facebook
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            📸 Instagram
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            💼 LinkedIn
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            🖥️ GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
