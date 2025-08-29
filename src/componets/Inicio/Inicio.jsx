import React from "react";
import { Link } from "react-router-dom";
import "./Inicio.css"; // Archivo CSS separado para estilos

function Inicio() {
  return (
    <div className="inicio-container">
      {/* Contenido principal */}
      <main className="inicio-content">
        <h1 className="inicio-title">¡Bienvenido a tu Gestor de Tareas!</h1>
        <p className="inicio-text">
          Organiza tus proyectos y pendientes de manera sencilla, rápida y eficiente.
        </p>

        <div className="inicio-buttons">
          <Link to="/tasks" className="btn btn-main">🚀 Empezar</Link>
          <Link to="/about" className="btn btn-secondary">ℹ️ Más información</Link>
        </div>
      </main>
    </div>
  );
}

export default Inicio;
