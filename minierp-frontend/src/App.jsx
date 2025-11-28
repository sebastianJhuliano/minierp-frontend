import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import ProductosPage from "./pages/ProductosPage";
import ProductoFormPage from "./pages/ProductoFormPage";
import PrivateRoute from "./routes/PrivateRoute";

function App() {
  return (
    <>
      <Navbar />

      <div className="container py-4">
        <Routes>
          {/* Login */}
          <Route path="/login" element={<LoginPage />} />

          {/* Listado de productos */}
          <Route
            path="/productos"
            element={
              <PrivateRoute>
                <ProductosPage />
              </PrivateRoute>
            }
          />

          {/* Alta de producto */}
          <Route
            path="/productos/nuevo"
            element={
              <PrivateRoute>
                <ProductoFormPage modo="crear" />
              </PrivateRoute>
            }
          />

          {/* Edición de producto */}
          <Route
            path="/productos/:id"
            element={
              <PrivateRoute>
                <ProductoFormPage modo="editar" />
              </PrivateRoute>
            }
          />

          {/* Cualquier otra ruta manda al login */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
