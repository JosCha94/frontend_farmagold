'use client'
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
interface Producto {
  id: number;
  nombre: string;
  categoria: number;
}


export default function Productos() {
  const { loged, categoriaId, productoId, setProductoId } = useAuth();
  const [productos, setProductos] = useState<Producto[]>([]);
  const [buscarProductos, setBuscarProductos] = useState("");
  const [productosFiltrados, setProductosFiltrados] = useState<Producto[]>([]);
  // const [productoActivo, setProductoActivo] = useState<string | null>(null);

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/productos/listar`, {
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (!res.ok) {
          const errorData = await res.json(); // <-- leer detalle del error
          console.error('Error del servidor:', errorData);
          throw new Error(errorData.message || res.statusText);
        }
        const data = await res.json();
        setProductos(data.data);
      } catch (error) {
        console.error('Error:', error);
        alert('Hubo un error al listar los datos');
      }
    };

    obtenerProductos();

  }, []);

  useEffect(() => {
    let filtrados = [...productos];

    // filtro por categoria
    if (categoriaId !== 999) {
      filtrados = productos.filter((producto: Producto) => producto.categoria === categoriaId);
    } else {
      const uniqueNames = new Set();
      filtrados = productos.filter((producto: Producto) => {
        if (!uniqueNames.has(producto.nombre)) {
          uniqueNames.add(producto.nombre);
          return true;
        }
        return false;
      });
    }

    // filtro por busqueda
    if (buscarProductos) {
      filtrados = filtrados.filter(
        (producto) => producto.nombre.toLowerCase().includes(buscarProductos.toLowerCase())
      );
    }



    setProductosFiltrados(filtrados);
  }, [categoriaId, productos, buscarProductos]);

  if (loged === null || categoriaId === null) return null;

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
            <Button
              key={producto.id}
              variant={"silver"}
              size={"silver"}
              className={`${productoId?.nombre === producto.nombre ? 'bg-silver' : ''} h-30`}
              onClick={() => {
                setProductoId({ id: producto.id, nombre: producto.nombre });

              }}
            >
              {producto.nombre}
            </Button>
          ))
        ) : (
          <p>No hay productos disponibles</p>
        )}
      </div>
    </div>
  );
}
