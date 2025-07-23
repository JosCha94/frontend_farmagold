'use client'
import { useEffect, useState } from "react";
import { borrarDePedido, handleCantidadChange } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';
// import { useRouter } from 'next/navigation';


interface Lote {
  id: number;
  descripcion: string;
  stock_disponible: number;
  vencimiento: string;
  precio_venta: number;
  id_Presentacion: number;
  id_Marca: number
}

interface Presentacion {
  id: number;
  nombre: string;
}

interface CustomError {
  status?: number;
  message?: string;
}

interface Props {

  verPedido: boolean
}

export default function Lotes({ verPedido }: Props) {
  const { loged, setLoged, pedido, setPedido, productoId, cantidades,
    setCantidades } = useAuth();
  const [lotes, setLotes] = useState<Lote[]>([]);
  const [buscarLotes, setBuscarLotes] = useState("");
  const [presentaciones, setPresentaciones] = useState<Presentacion[]>([]);
  const [filtroPresentacion, setFiltroPresentacion] = useState<number | null>(
    null
  );
  const [sinLotes, setSinLotes] = useState(false);
  // const router = useRouter();

  useEffect(() => {
    const obtenerLotes = async (productoId: number) => {
      try {
        setSinLotes(false);
        const res = await fetch(`http://localhost:8000/api/lotes/${productoId}`, {
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const data = await res.json();
        if (!res.ok) {
          throw { status: res.status, message: data.message || res.statusText };
        }

        setLotes(data.data);
        setSinLotes(data.data.length === 0);
      } catch (error) {
        console.error('Error:', error);
        const err = error as CustomError;

        if (err.status === 401) {
          Swal.fire({
            icon: 'error',
            title: 'Sesión expirada',
            text: 'Por favor, inicie sesión nuevamente',
            confirmButtonText: 'Aceptar'
          }).then(() => {
            setLoged(null);
            // router.push('/');
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Hubo un error al listar los lotes'
          });
        }
      }
    };

    if ((productoId?.id !== null && productoId?.id !== undefined) || verPedido) {
      if (productoId?.id !== null && productoId?.id !== undefined) {
        obtenerLotes(productoId.id);
      }
    }
  }, [productoId, verPedido]);

  useEffect(() => {
    if (!loged) return;
    const fetchPresentaciones = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/presentaciones/listar", {
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const data = await response.json();


        if (!response.ok) {
          throw {
            status: response.status,
            message: data.message || response.statusText,
          };
        }

        setPresentaciones(data.data);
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
              // router.push('/pedidos');
            }
          });
          return;
        }
        Swal.fire('Error', 'Hubo un error al listar las presentaciones', 'error');
      }
    };
    fetchPresentaciones();
  }, [loged]);

  const lotesFiltrados = lotes
    .filter((lote) =>
      lote.descripcion.toLowerCase().includes(buscarLotes.toLowerCase())
    )
    .filter((lote) =>
      filtroPresentacion ? lote.id_Presentacion === filtroPresentacion : true
    );

  const presentacionesLotes = [
    ...new Set(lotes.map((lote) => lote.id_Presentacion)),
  ];

  // Guardar el pedido en sessionStorage
  useEffect(() => {
    sessionStorage.setItem("pedido", JSON.stringify(pedido));
  }, [pedido]);

  if (loged === null || productoId === null) return null;

  return (
    <div className="lotes-container py-25">
      {lotes.length > 0 && (
        <>
          <input
            type="text"
            placeholder="Buscar lote..."
            value={buscarLotes}
            onChange={(e) => setBuscarLotes(e.target.value)}
            className="buscador"
          />

          <div className="flex gap-10 mt-20 mb-4">
            <Button
              variant={"silver"}
              size={"silver"}
              onClick={() => setFiltroPresentacion(null)}
              className={`px-8 ${filtroPresentacion == null ? 'bg-gray-300' : 'bg-transparent'} rounded`}
            >
              Todos
            </Button>
            {presentacionesLotes.map((id) => {
              const presentacion = presentaciones.find((p) => p.id === id);
              return (
                <Button
                  key={id}
                  variant={"silver"}
                  size={"silver"}
                  onClick={() => setFiltroPresentacion(id)}
                  // className="px-4 py-2 bg-blue-500 text-white rounded"
                  className={`${presentacion?.id === filtroPresentacion ? 'bg-silver' : ''} h-30`}
                >
                  {presentacion ? presentacion.nombre : "Desconocida"}
                </Button>
              );
            })}
          </div>
        </>
      )}

      <div className="flex flex-wrap justify-center gap-x-50 gap-y-50 py-60">
        {lotesFiltrados.length > 0 ? (
          lotesFiltrados.map((lote) => (
            <div key={lote.id} className="w-350">
              <p>{lote.descripcion}</p>
              <div>
                <p>Stock disponible: {lote.stock_disponible}</p>
                <p>Vencimiento: {lote.vencimiento}</p>
                <p>Marca: {lote.id_Marca}</p>
                <p>Precio: {lote.precio_venta}</p>
                <div className="flex items-center gap-20">
                  <p>Agregar al pedido:</p>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-50 mt-10"
                    min="1"
                    max={lote.stock_disponible}
                    value={
                      cantidades[lote.id]?.cantidad ??
                      pedido.find((item) => item.id === lote.id)?.cantidad ??
                      ""
                    }
                    // value={cantidades[lote.id] || ""}
                    onChange={(e) =>
                      handleCantidadChange(lote.id, Number(e.target.value), setCantidades, lote.precio_venta, productoId.nombre ?? "", setPedido)
                    }
                  />
                  <p>
                    Subtotal:{" "}
                    {pedido[lote.id]?.subtotal ??
                      pedido.find((item) => item.id === lote.id)?.subtotal ??
                      ""}
                  </p>
                </div>
                {pedido.find((item) => item.id === lote.id) && (
                  <button
                    className="bg-red-500 text-white px-10 py-4 mt-10 rounded w-full"
                    title="Eliminar del pedido"
                    onClick={() => {
                      borrarDePedido(lote.id, setPedido, setCantidades);
                    }}
                  >
                    Eliminar del pedido
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <>
            {productoId?.id && (
              !sinLotes ? (
                <p>Cargando lotes...</p>
              ) : (
                <p>No se encontraron lotes de {productoId.nombre}</p>
              )
            )}
          </>
        )}
      </div>
    </div>
  );
}
