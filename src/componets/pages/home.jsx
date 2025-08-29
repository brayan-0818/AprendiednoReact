import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-hero-section">
      <div className="home-hero-content">
        <h1>Organiza tu vida, <br /> conquista tus días.</h1>
        <p>
          Gestiona tus tareas y proyectos con facilidad. 
          Desde la vibrante Medellín, te ayudamos a ser más productivo.
        </p>
        <div className="home-hero-buttons">
          <Link to="/tasks" className="btn-primary-hero">Empezar Ahora</Link>
          <Link to="/about" className="btn-secondary-hero">Saber Más</Link>
        </div>
      </div>
      <div className="home-hero-image-container">
        <img src={heroImage} alt="Persona organizando tareas" className="home-hero-image" />
      </div>
    </div>
  );
}

export default Home;
