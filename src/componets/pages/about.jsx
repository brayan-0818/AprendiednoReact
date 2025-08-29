import React from "react";
import { Link } from "react-router-dom";
import "./about.css";

export default function Nosotros() {
  return (
    <div className="nosotros-page">
      <div className="nosotros-overlay">
        <div className="nosotros-content">
          <h1>👨‍💻 Sobre Nosotros</h1>
          <p>
            Somos un equipo apasionado por la tecnología, el desarrollo de software
            y la innovación. Nuestro objetivo es crear aplicaciones modernas,
            fáciles de usar y que realmente aporten valor a los usuarios.
          </p>
          <p>
            En este proyecto aprendimos a configurar una aplicación en React con
            navegación, instalación de librerías y corrección de errores comunes.
            Este es solo el comienzo de un camino lleno de aprendizaje y grandes retos.
          </p>

          {/* Botón que lleva a /conoce-mas */}
          <Link to="/conoceMas" className="btn-nosotros">
            Conoce Más
          </Link>
        </div>
      </div>
    </div>
  );
}
