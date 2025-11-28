import { Link, useLocation, useNavigate } from "react-router-dom";
import { borrarToken, obtenerToken } from "../services/auth";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const token = obtenerToken();

  // Ocultar navbar en la pantalla de login
  if (location.pathname === "/login") {
    return null;
  }

  const handleLogout = () => {
    borrarToken();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-light bg-light px-4 border-bottom">
      <span className="navbar-brand mb-0 h1">MiniERP Frontend</span>

      <div>
        <Link
          to="/productos"
          className={`btn btn-outline-primary btn-sm me-2 ${
            location.pathname.startsWith("/productos") ? "active" : ""
          }`}
        >
          Productos
        </Link>

        {token && (
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={handleLogout}
          >
            Cerrar sesión
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
