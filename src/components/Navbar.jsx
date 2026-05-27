import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <div className="logo" onClick={() => navigate('/')}> 
        <span className="logo-mark">◆</span>
        <span>
          Padel<span>IQ</span>
        </span>
      </div>

      <nav>
        <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
          Inicio
        </NavLink>
        <NavLink to="/upload" className={({ isActive }) => (isActive ? "active" : "")}>
          Subir partido
        </NavLink>
        <NavLink to="/report" className={({ isActive }) => (isActive ? "active" : "")}>
          Informe
        </NavLink>
        <NavLink to="/performance" className={({ isActive }) => (isActive ? "active" : "")}>
          Rendimiento
        </NavLink>
      </nav>

      <div className="nav-actions">
        <button className="btn btn-outline">Iniciar sesión</button>
        <button className="btn btn-green" onClick={() => navigate('/upload')}>
          Prueba gratis
        </button>
      </div>
    </header>
  );
}

export default Navbar;
