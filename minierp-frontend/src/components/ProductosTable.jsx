// Tabla de productos con botones de editar y eliminar

function ProductosTable({ productos, onEditar, onEliminar }) {
  // Aseguramos que sea un array
  if (!Array.isArray(productos) || productos.length === 0) {
    return <p>No hay productos para mostrar.</p>;
  }

  return (
    <table className="table table-striped mt-3">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>SKU</th>
          <th>Precio</th>
          <th>Stock</th>
          <th className="text-end">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {productos.map((p) => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name || p.nombre}</td>
            <td>{p.sku}</td>
            <td>{p.price || p.unit_price || p.precio}</td>
            <td>{p.stock}</td>
            <td className="text-end">
              <button
                className="btn btn-sm btn-secondary me-2"
                onClick={() => onEditar(p.id)}
              >
                Editar
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => onEliminar(p.id)}
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProductosTable;
