'use client'
import { useEffect, useState } from "react";
import { borrarDePedido, handleCantidadChange } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';
import { Input } from "@/components/ui/input";

// import { useRouter } from 'next/navigation';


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


interface CustomError {
  status?: number;
  message?: string;
}

interface Props {

  verPedido: boolean
  setLotes: React.Dispatch<React.SetStateAction<Lote[]>>
  lotes: Lote[]
}

function capitalizeWords(str: string) {
  return str
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function formatConcentracion(conc: string) {
  const num = parseFloat(conc);
  if (isNaN(num)) return conc ?? ''; // por si es null, string o no numérico
  return Number.isInteger(num) ? num.toString() : num.toFixed(2);
}

export default function Lotes({ verPedido, setLotes, lotes }: Props) {
  const { loged, setLoged, pedido, setPedido, productoId, cantidades,
    setCantidades } = useAuth();
  // const [lotes, setLotes] = useState<Lote[]>([]);
  const [buscarLotes, setBuscarLotes] = useState("");
  const [criterioBusqueda, setCriterioBusqueda] = useState("descripcion");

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
    .filter((lote) => {

      if (criterioBusqueda === "descripcion") {
        return lote.descripcion.toLowerCase().includes(buscarLotes.toLowerCase());
      } else if (criterioBusqueda === "lote") {
        return lote.lote?.toLowerCase().includes(buscarLotes.toLowerCase());
      } else if (criterioBusqueda === "marca") {
        return lote.Marca?.toLowerCase().includes(buscarLotes.toLowerCase());
      } else if (criterioBusqueda === "presentacion") {
        // ✅ Buscar en la presentación (forma farmacéutica + concentración + unidad)
        const presentacion = `${lote.forma_farmaceutica} ${lote.concentracion ?? ''} ${lote.unidad_medida ?? ''}`;
        return presentacion.toLowerCase().includes(buscarLotes.toLowerCase());
      } else if (criterioBusqueda === "presentacion_venta") {
        // ✅ Buscar en la presentación de venta completa
        const presentacionVenta = `${lote.presentacion} X ${lote.cantidad_por_presentacion ?? ''} ${lote.presentacion_comercial ?? ''}`;
        return presentacionVenta.toLowerCase().includes(buscarLotes.toLowerCase());

        return true;
      }
    })

  if (loged === null || productoId === null) return null;

  return (
    <div className="lotes-container py-25">
      {lotes.length > 0 && (
        <>
          <Input
            type="text"
            placeholder={
              criterioBusqueda === 'descripcion' ? "Buscar por descripción..." :
                criterioBusqueda === 'lote' ? "Buscar por lote..." :
                  criterioBusqueda === 'marca' ? "Buscar por marca..." :
                    criterioBusqueda === 'presentacion' ? "Buscar por presentación..." :
                      criterioBusqueda === 'presentacion_venta' ? "Buscar por presentación de venta..." :
                        "Buscar lote..."
            }
            value={buscarLotes}
            onChange={(e) => setBuscarLotes(e.target.value)}
            className="h-30 w-auto my-10"
          />

          <div className="flex gap-10">
            <Button
              variant="silver"
              size={"boton"}
              className={`${criterioBusqueda === 'descripcion' ? "bg-silver" : ""}`}
              onClick={() => {
                setCriterioBusqueda('descripcion')
              }}
            >Descripcíon
            </Button>
            <Button
              variant="silver"
              size={"boton"}
              className={`${criterioBusqueda === 'lote' ? "bg-silver" : ""}`}
              onClick={() => {
                setCriterioBusqueda('lote')
              }}
            >Lote
            </Button>
            <Button
              variant="silver"
              size={"boton"}
              className={`${criterioBusqueda === 'marca' ? "bg-silver" : ""}`}
              onClick={() => {
                setCriterioBusqueda('marca')
              }}
            >Marca
            </Button>
            <Button
              variant="silver"
              size={"boton"}
              className={`${criterioBusqueda === 'presentacion' ? "bg-silver" : ""}`}
              onClick={() => {
                setCriterioBusqueda('presentacion')
              }}
            >Presentación
            </Button>
            <Button
              variant="silver"
              size={"boton"}
              className={`${criterioBusqueda === 'presentacion_venta' ? "bg-silver" : ""}`}
              onClick={() => {
                setCriterioBusqueda('presentacion_venta')
              }}
            >Presentación de venta
            </Button>
          </div>
        </>
      )}

      <div className="flex flex-wrap justify-center gap-x-50 gap-y-50 py-60">
        {lotesFiltrados.length > 0 ? (
          lotesFiltrados.map((lote) => (
            <div key={lote.id} className="w-350 border p-6 rounded-lg shadow-md">
              <p>{lote.descripcion}</p>
              <div>
                <p>
                  <b>Presentación:</b> {capitalizeWords(`${lote.forma_farmaceutica ? lote.forma_farmaceutica : lote.presentacion_comercial} ${formatConcentracion(lote.concentracion)} ${lote.unidad_medida ?? ''}`)}
                </p>
                <p><b>Presentacion de venta:</b> {capitalizeWords(`${lote.presentacion} X ${lote.cantidad_por_presentacion ?? ''} ${lote.presentacion_comercial ?? ''}`)}</p>
                <p><b>Stock disponible:</b> {lote.stock_disponible}</p>
                <p><b>Vencimiento:</b> {lote.vencimiento}</p>
                <p><b>Marca:</b> {lote.Marca}</p>
                <p><b>Precio:</b> {lote.precio_venta}</p>
                <div className="flex items-center gap-20">
                  <p><b>Agregar al pedido:</b></p>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-50 mt-10 border-2"
                    min="1"
                    max={lote.stock_disponible}
                    value={
                      cantidades[lote.id]?.cantidad ??
                      pedido.find((item) => item.id === lote.id)?.cantidad ??
                      ""
                    }
                    onChange={(e) =>
                      handleCantidadChange(lote.id, Number(e.target.value), setCantidades, lote.precio_venta, productoId.nombre ?? "", setPedido)
                    }
                  />
                  <p>
                    <span className={pedido[lote.id]?.subtotal ??
                      pedido.find((item) => item.id === lote.id) ? 'font-bold' :
                      ""}>Subtotal:{" "}</span>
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
    </div >
  );
}
