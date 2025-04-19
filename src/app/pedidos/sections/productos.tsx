// import React from "react";

// interface Producto {
//   id: number;
//   nombre: string;
// }

// interface ProductosProps {
//   productos: Producto[];
//   buscarProductos: string;
//   setBuscarProductos: (value: string) => void;
//   onSelectProducto: (productoId: number) => void;
// }

// export default function Productos({
//   productos,
//   buscarProductos,
//   setBuscarProductos,
//   onSelectProducto,
// }: ProductosProps) {
//   const productosFiltrados = productos.filter((producto) =>
//     producto.nombre.toLowerCase().includes(buscarProductos.toLowerCase())
//   );

//   return (
//     <div className="productos-container py-25">
//       <input
//         type="text"
//         placeholder="Buscar producto..."
//         value={buscarProductos}
//         onChange={(e) => setBuscarProductos(e.target.value)}
//         className="buscador"
//       />

//       <div className="flex justify-around gap-20 w-fit mt-120 mx-auto">
//         {productosFiltrados.length > 0 ? (
//           productosFiltrados.map((producto) => (
//             <button
//               key={producto.id}
//               onClick={() => onSelectProducto(producto.id)}
//             >
//               <h3>{producto.nombre}</h3>
//             </button>
//           ))
//         ) : (
//           <p>No hay productos disponibles</p>
//         )}
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";

interface Producto {
  id: number;
  nombre: string;
}

interface ProductosProps {
  categoriaId: number;
  setProductoId: React.Dispatch<React.SetStateAction<number | null>>;
}

export default function Productos({ categoriaId, setProductoId }: ProductosProps) {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [buscarProductos, setBuscarProductos] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/productos/${categoriaId}`);
        if (!res.ok) {
          throw new Error(`Error en la solicitud: ${res.statusText}`);
        }
        const data = await res.json();
        setProductos(data.data);
      } catch (err) {
        setError((err as Error).message);
      }
    };

    if (categoriaId) {
      obtenerProductos();
    }
  }, [categoriaId]);

  const productosFiltrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(buscarProductos.toLowerCase())
  );

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="productos-container py-25">
      <input
        type="text"
        placeholder="Buscar producto..."
        value={buscarProductos}
        onChange={(e) => setBuscarProductos(e.target.value)}
        className="buscador"
      />

      <div className="flex justify-around gap-20 w-fit mt-120 mx-auto">
        {productosFiltrados.length > 0 ? (
          productosFiltrados.map((producto) => (
            <button
              key={producto.id}
              onClick={() => setProductoId(producto.id)}
            >
              <h3>{producto.nombre}</h3>
            </button>
          ))
        ) : (
          <p>No hay productos disponibles</p>
        )}
      </div>
    </div>
  );
}
