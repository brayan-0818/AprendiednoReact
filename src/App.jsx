
import { Routes, Route, Link } from "react-router-dom";
import ListaDeTareas from "./componets/ListadeTareas/ListadeTarea";
import About from "./componets/pages/about";
import Inicio from "./componets/inicio/inicio";
import Home from "./componets/pages/home";
import ConoceMas from "./componets/conoceMas/conoceMas";

export default function App() {
  return (
    <div className="app">
      {/* Navbar de Navegación */}
      <nav className="navbar">
        <img className="logo1" src="logoSena.png" alt="logoSena.png" />
        <Link to="/Inicio" className="nav-link">
          <span className="nav-icon" role="img" aria-label="Home">🏠</span> Inicio
        </Link>
        <Link to="/tasks" className="nav-link">
          <span className="nav-icon" role="img" aria-label="tasks">📋</span> Tareas
        </Link>
        <Link to="/about" className="nav-link">
          <span className="nav-icon" role="img" aria-label="about">ℹ️</span> Acerca de
        </Link>
        <Link to="/conoceMas" className="nav-link">
          <span className="nav-icon" role="img" aria-label="about"></span> conoceMas
        </Link>
      </nav>
      
  
      {/* Rutas */}
      <Routes>
         <Route path="/Home" element={<Home/>} />
         <Route path="/inicio" element={<Inicio />} />
         <Route path="/tasks" element={<ListaDeTareas />} />
         <Route path="/about" element={<About />} />
         <Route path="/conoceMas" element={<ConoceMas />} />
        

   
       
      </Routes>
    </div>
  );
}

