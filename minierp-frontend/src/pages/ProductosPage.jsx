import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { obtenerProductos, eliminarProducto } from "../services/api";
import ProductosTable from "../components/ProductosTable";

function ProductosPage() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const cargar = async () => {
      setCargando(true);
      setError("");

      try {
        const data = await obtenerProductos();
        setProductos(data);
      } catch (err) {
        console.error(err);
        setError("Error al cargar los productos desde la API.");
      } finally {
        setCargando(false);
      }
    };

    cargar();
  }, []);

  const irANuevo = () => {
    navigate("/productos/nuevo");
  };

  const irAEditar = (id) => {
    navigate(`/productos/${id}`);
  };

  const handleEliminar = async (id) => {
    const confirmar = window.confirm(
      "¿Seguro que deseas eliminar este producto?"
    );
    if (!confirmar) return;

    try {
      await eliminarProducto(id);
      // Sacamos el producto del estado local
      setProductos((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
      alert("No se pudo eliminar el producto");
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="mb-0">Productos</h2>
          <small className="text-muted">
            Lista de productos obtenida desde el servicio MiniERP.
          </small>
        </div>

        <button className="btn btn-primary" onClick={irANuevo}>
          Nuevo producto
        </button>
      </div>

      {cargando && <p>Cargando...</p>}
      {error && <div className="alert alert-danger">{error}</div>}

      {!cargando && !error && (
        <ProductosTable
          productos={productos}
          onEditar={irAEditar}
          onEliminar={handleEliminar}
        />
      )}
    </div>
  );
}

export default ProductosPage;
