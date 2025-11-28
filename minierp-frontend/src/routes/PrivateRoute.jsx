import { Navigate } from "react-router-dom";
import { obtenerToken } from "../services/auth";

// Envuelve rutas que se requieren estar logueado
function PrivateRoute({ children }) {
  const token = obtenerToken();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default PrivateRoute;
