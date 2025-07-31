'use client'
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';
import { Input } from "@/components/ui/input";
// import { useRouter } from 'next/navigation';
interface Producto {
  id: number;
  nombre: string;
  categoria: number;
}

interface CustomError {
  status?: number;
  message?: string;
}

interface ProductosProps {
  productos: Producto[];
  setProductos: (productos: Producto[]) => void;
}

export default function Productos({ productos, setProductos }: ProductosProps) {
  const { loged, setLoged, categoriaId, productoId, setProductoId } = useAuth();
  // const [productos, setProductos] = useState<Producto[]>([]);
  const [buscarProductos, setBuscarProductos] = useState("");
  const [productosFiltrados, setProductosFiltrados] = useState<Producto[]>([]);
  // const router = useRouter();

  useEffect(() => {
    if (!loged) return;
    const obtenerProductos = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/productos/listar`, {
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || res.statusText);
        }

        setProductos(data.data);
      } catch (error) {
        console.error('Error:', error);
        const err = error as CustomError;

        if (err?.status === 401) {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Sesión expirada. Inicie sesión para continuar.',
            confirmButtonText: 'Aceptar'
          }).then((result) => {
            if (result.isConfirmed) {
              setLoged(null);
              // router.push('/');
            }
          });
          return;
        }
        Swal.fire('Error', 'Hubo un error al listar las categorías', 'error');
      }
    };

    obtenerProductos();

  }, [loged]);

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
    <div className="w-full py-25">
      <p className="text-14 font-semibold text-center mb-5">Selecciona una Producto</p>
      <Input
        type="text"
        placeholder="Buscar producto..."
        value={buscarProductos}
        onChange={(e) => setBuscarProductos(e.target.value)}
        className="buscador h-30 w-auto my-10"
      />
      <div className="flex justify-around flex-wrap gap-20 w-fit mt-20 mx-auto">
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
