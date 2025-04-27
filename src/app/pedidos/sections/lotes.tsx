'use client'
import { useEffect, useState } from "react";
import { borrarDePedido, handleCantidadChange } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

interface Lote {
  id: number;
  descripcion: string;
  stock: number;
  vencimiento: string;
  precio_venta: number;
  id_Presentacion: number;
}

interface Presentacion {
  id: number;
  nombre: string;
}

// interface LotesProps {
//   productoId: number;
//   // pedido: { id: number; cantidad: number; subtotal: number }[];
//   // setPedido: React.Dispatch<
//   //   React.SetStateAction<{ id: number; cantidad: number; subtotal: number }[]>
//   // >;
//   cantidades: { [key: number]: { cantidad: number } };
//   setCantidades: React.Dispatch<
//     React.SetStateAction<{ [key: number]: { cantidad: number } }>
//   >;
// }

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
        const res = await fetch(`http://localhost:8000/api/lotes/${productoId}`);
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
    if (productoId) {
      obtenerLotes(productoId);
    }
  }, [productoId]);

  useEffect(() => {
    const fetchPresentaciones = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/presentaciones/listar");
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
        <button
          onClick={() => setFiltroPresentacion(null)}
          className="px-4 py-2 bg-gray-300 rounded"
        >
          Todos
        </button>
        {presentacionesLotes.map((id) => {
          const presentacion = presentaciones.find((p) => p.id === id);
          return (
            <button
              key={id}
              onClick={() => setFiltroPresentacion(id)}
              className="px-4 py-2 bg-blue-500 text-white rounded"
            >
              {presentacion ? presentacion.nombre : "Desconocida"}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap justify-center gap-x-50 gap-y-50 py-60">
        {lotesFiltrados.length > 0 ? (
          lotesFiltrados.map((lote) => (
            <div key={lote.id} className="w-350">
              <p>{lote.descripcion}</p>
              <div>
                <p>Stock disponible: {lote.stock}</p>
                <p>Vencimiento: {lote.vencimiento}</p>
                <p>Precio: {lote.precio_venta}</p>
                <div className="flex items-center gap-20">
                  <p>Agregar al pedido:</p>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-50 mt-10"
                    min="1"
                    max={lote.stock}
                    value={
                      cantidades[lote.id]?.cantidad ??
                      pedido.find((item) => item.id === lote.id)?.cantidad ??
                      ""
                    }
                    // value={cantidades[lote.id] || ""}
                    onChange={(e) =>
                      handleCantidadChange(lote.id, Number(e.target.value), setCantidades, lote.precio_venta, setPedido)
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
