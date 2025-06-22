'use client'
import { useEffect, useState } from "react";
interface Props {
  verPedido: boolean
  setVerPedido: React.Dispatch<React.SetStateAction<boolean>>
}
import { borrarDePedido, handleCantidadChange } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import Checkout from "./checkout";
import { Button } from "@/components/ui/button";


interface Lote {
  id: number;
  descripcion: string;
  stock: number;
  vencimiento: string;
  precio_venta: number;
  id_Presentacion: number;
}
export default function Pedido({ verPedido, setVerPedido }: Props) {
  const { pedido, setPedido, cantidades, setCantidades } = useAuth();
  const [data, setData] = useState([]);

  const listarLotes = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/lotes/listar`, {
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
      const result = await res.json();
      setData(result.data);
      // console.log(result.data);
    } catch (error) {
      console.error('Error:', error);
      return {};
    }
  };

  const lotesFiltrados = data.filter((lote: Lote) =>
    pedido.some((item) => item.id === lote.id)
  );

  const lotesConCantidad = lotesFiltrados.map((lote: Lote) => {
    const itemPrueba = pedido.find((item) => item.id === lote.id);
    return { ...lote, cantidad: itemPrueba ? itemPrueba.cantidad : 0 };
  });

  const calcularTotal = () => {
    return pedido.reduce((total, item) => total + item.subtotal, 0);
  };
  useEffect(() => {
    if (verPedido) {
      listarLotes();
    }
  }, [verPedido]);
  return (
    <div className='w-full min-h-screen max-h-auto bg-white top-0 absolute z-50 left-0'>
      <div className="w-screen container md:py-30 py-15  overflow-y-auto ">
        <h2 className="text-center text-black">Pedido</h2>
        <div className="min-h-screen max-h-auto w-full flex md:flex-row flex-col gap-20 mt-20 relative">
          <button className="text-30 font-bold top-[-70] right-0 text-black absolute"
            onClick={() => setVerPedido(false)}>X</button>
          {pedido.length > 0 ? (
            <>
              <div className="md:w-[70%] w-full">
                {lotesConCantidad.map((lote) => (
                  <div key={lote.id} className="w-full !h-fit py-20">
                    <div className="flex gap-10 gap-x-20">
                      <p className="w-fit">Descripción: {lote.descripcion}</p>
                      <p className="w-fit">Stock: {lote.stock}</p>
                      <p className="w-fit">Vencimiento: {lote.vencimiento}</p>
                    </div>
                    <div className="flex items-baseline gap-10 gap-x-20">
                      <p className="w-fit">Precio: {lote.precio_venta}</p>
                      <p className="w-fit">Cantidad:
                        <input
                          type="number"
                          placeholder="0"
                          className="w-50 mt-10 text-center !border-2 !border-solid !border-black rounded"
                          min="1"
                          max={lote.stock}
                          value={cantidades[lote.id]?.cantidad ?? lote.cantidad}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleCantidadChange(
                              lote.id,
                              Number(e.target.value),
                              setCantidades,
                              lote.precio_venta,
                              pedido.find((item) => item.id === lote.id)?.producto ?? "Producto no especificado",
                              setPedido)
                          }
                        />
                      </p>
                      <p>
                        Subtotal:{" "}
                        {pedido[lote.id]?.subtotal ??
                          pedido.find((item) => item.id === lote.id)?.subtotal ??
                          ""}
                      </p>
                      <Button
                        variant="delete"
                        title="Eliminar del pedido"
                        onClick={() => {
                          borrarDePedido(lote.id, setPedido, setCantidades);
                        }}
                      >
                        Eliminar
                      </Button>
                    </div>
                  </div>
                ))}
                <p className="text-16 font-semibold">Total a pagar = {calcularTotal()} </p>
              </div>
              <div className="md:w-[30%] w-full">
                <Checkout setVerPedido={setVerPedido} monto={calcularTotal()} />
              </div>
            </>
          ) : (
            <p>No hay pedidos disponibles.</p>
          )}

        </div>
      </div>
    </div>
  )
}

