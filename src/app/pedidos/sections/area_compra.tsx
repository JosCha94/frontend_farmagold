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
interface CustomError {
  status?: number;
  message?: string;
}
export default function AreaCompra() {
  const { loged, setLoged, pedido } = useAuth();
  const [verPedido, setVerPedido] = useState(false);
  const [categorias, setData] = useState<Categoria[]>([]);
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

  return (
    <section className="container pt-120 min-h-screen max-h-auto relative">
      <Categorias categorias={categorias} />
      <Productos />
      <Lotes verPedido={verPedido} />
      {pedido.length > 0 ? (
        <Button variant="default" className=" h-45 fixed top-100 right-30"
          onClick={() => setVerPedido(true)}>Ver Pedido</Button>
      ) : ('')}
      {verPedido ? (
        <Pedido verPedido={verPedido} setVerPedido={setVerPedido} />
      ) : ('')}
    </section>
  );
}