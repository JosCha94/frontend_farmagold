'use client'
import { useEffect, useState } from "react";
import { borrarDePedido, handleCantidadChange } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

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


export default function Lotes() {
  const { loged, pedido, setPedido, productoId, cantidades,
    setCantidades } = useAuth();
  const [lotes, setLotes] = useState<Lote[]>([]);
  const [buscarLotes, setBuscarLotes] = useState("");
  const [presentaciones, setPresentaciones] = useState<Presentacion[]>([]);
  const [filtroPresentacion, setFiltroPresentacion] = useState<number | null>(
    null
  );


  useEffect(() => {
    const obtenerLotes = async (productoId: number) => {
      try {
        const res = await fetch(`http://localhost:8000/api/lotes/${productoId}`, {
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
        setLotes(data.data);
        // setMostrarLotes(true);
      } catch (error) {
        console.error('Error:', error);
        alert('Hubo un error al listar los datos');
      }
    };
    if (productoId?.id) {
      obtenerLotes(productoId?.id);
    }
  }, [productoId]);

  useEffect(() => {
    const fetchPresentaciones = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/presentaciones/listar", {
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
        setPresentaciones(data.data);
      } catch (error) {
        console.error('Error:', error);
        alert('Hubo un error al listar los datos');
      }
    };
    fetchPresentaciones();
  }, []);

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
          <p>No hay productos disponibles</p>
        )}
      </div>
    </div>
  );
}
