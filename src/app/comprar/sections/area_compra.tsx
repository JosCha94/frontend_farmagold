"use client";

import { useAuth } from "@/context/AuthContext";
import Categorias from "./categorias";
import Productos from "./productos";
import Lotes from "./lotes";
import Pedido from "./pedidos";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';
// import { useRouter } from 'next/navigation';


interface Categoria {
  id: number;
  nombre: string;
  estado: number;
}
interface Producto {
  id: number;
  nombre: string;
  categoria: number;
}
interface CustomError {
  status?: number;
  message?: string;
}
interface Lote {
  id: number;
  descripcion: string;
  stock_disponible: number;
  vencimiento: string;
  precio_venta: number;
  id_Presentacion: number;
  id_Marca: number
  presentacion: string;
  cantidad_por_presentacion: number;
  presentacion_comercial: string;
  unidad_medida: string;
  forma_farmaceutica: string;
  concentracion: string;
  Marca: string;
  lote?: string; // Agregado para evitar el error de propiedad inexistente
}

export default function AreaCompra() {
  const { loged, setLoged, pedido } = useAuth();
  const [verPedido, setVerPedido] = useState(false);
  const [categorias, setData] = useState<Categoria[]>([]);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [lotes, setLotes] = useState<Lote[]>([]);
  // const router = useRouter();

  useEffect(() => {
    if (!loged) return;
    const obtenerDatos = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/categorias/listar", {
          credentials: "include",
          headers: { "Content-Type": "application/json" },
        });

        const jsonData = await response.json();

        if (!response.ok) {
          throw {
            status: response.status,
            message: jsonData.message || response.statusText,
          };
        }
        setData(jsonData.data);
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

    obtenerDatos();

  }, [loged]);

  const GuardarPedido = async () => {
    if (pedido.length === 0) {
      Swal.fire('Error', 'No hay productos en el pedido', 'error');
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/api/pedidos/guardar_pedido", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pedido: pedido }),
      });

      const jsonData = await response.json();

      if (!response.ok) {
        throw {
          status: response.status,
          message: jsonData.message || response.statusText,
        };
      }
      // console.log("Pedido guardado:", pedido);
      Swal.fire('Éxito', 'Pedido guardado correctamente', 'success');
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
      Swal.fire('Error', 'Hubo un error al guardar el pedido', 'error');
    }
  };

  return (
    <section className="container pt-120 min-h-screen max-h-auto relative">
      <Categorias categorias={categorias} setLotes={setLotes} />
      <Productos productos={productos} setProductos={setProductos} />
      <Lotes verPedido={verPedido} setLotes={setLotes} lotes={lotes} />
      {pedido.length > 0 ? (
        <>
          <Button variant="default" className=" h-45 fixed top-100 right-30"
            onClick={() => setVerPedido(true)}>Ver Pedido</Button>

          <Button variant="default" className=" h-45 fixed top-160 right-30"
            onClick={() => GuardarPedido()}>Guardar Pedido</Button>
        </>
      ) : ('')}
      {verPedido ? (
        <Pedido verPedido={verPedido} setVerPedido={setVerPedido} />
      ) : ('')}
    </section>
  );
}