import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  crearProducto,
  actualizarProducto,
  obtenerProductoPorId,
} from "../services/api";

function ProductoFormPage({ modo }) {
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const { id } = useParams();
  const navigate = useNavigate();

  const esEdicion = modo === "editar";

  // para cargar los datos si estamos en modo edicion 
  useEffect(() => {
    const cargarProducto = async () => {
      if (!esEdicion || !id) return;

      setCargando(true);
      setError("");

      try {
        const p = await obtenerProductoPorId(id);
        setName(p.name || p.nombre || "");
        setSku(p.sku || "");
        setPrice(p.price || p.unit_price || p.precio || "");
        setStock(p.stock || "");
      } catch (err) {
        console.error(err);
        setError("No se pudo cargar el producto.");
      } finally {
        setCargando(false);
      }
    };

    cargarProducto();
  }, [esEdicion, id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);

    const datos = {
      name,
      sku,
      price: Number(price),
      stock: Number(stock),
    };

    try {
      if (esEdicion && id) {
        await actualizarProducto(id, datos);
      } else {
        await crearProducto(datos);
      }

      navigate("/productos");
    } catch (err) {
      console.error(err);
      setError("No se pudo guardar el producto.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div>
      <h2>{esEdicion ? "Editar producto" : "Nuevo producto"}</h2>

      <form onSubmit={handleSubmit} className="mt-3" style={{ maxWidth: 600 }}>
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">SKU</label>
          <input
            className="form-control"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Precio</label>
          <input
            type="number"
            step="0.01"
            className="form-control"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Stock</label>
          <input
            type="number"
            className="form-control"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <button
          type="submit"
          className="btn btn-success"
          disabled={cargando}
        >
          {cargando ? "Guardando..." : "Guardar"}
        </button>

        <button
          type="button"
          className="btn btn-link ms-2"
          onClick={() => navigate("/productos")}
        >
          Cancelar
        </button>
      </form>
    </div>
  );
}

export default ProductoFormPage;
