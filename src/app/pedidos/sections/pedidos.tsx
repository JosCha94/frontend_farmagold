'use client'
import { useState } from "react";
import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { borrarDePedido, handleCantidadChange } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import Checkout from "./checkout";


interface Lote {
  id: number;
  descripcion: string;
  stock: number;
  vencimiento: string;
  precio_venta: number;
  id_Presentacion: number;
}

export default function Pedidos() {
  const { loged, pedido, setPedido, cantidades, setCantidades } = useAuth();
  const [data, setData] = useState([]);

  const listarLotes = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/lotes/listar`);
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


  if (loged === null) return null;

  return (
    <Dialog>
      <DialogTrigger asChild className="" >
        <Button variant="default" className=" h-45 absolute top-120 right-30" onClick={listarLotes}>Ver Pedido</Button>
      </DialogTrigger>
      <DialogContent className="w-screen h-screen max-w-full !rounded-none !bg-transparent border-none p-0 gap-0">
        <DialogHeader>
          <DialogTitle className="hidden" />
          <DialogDescription className="hidden" />
        </DialogHeader>

        <div className="w-screen container md:py-30 py-15  overflow-y-auto bg-white2">
          <h1 className="text-center text-black">Pedido</h1>
          <div className="min-h-screen 22 max-h-auto w-full flex md:flex-row flex-col gap-20 mt-20 relative">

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
                        <button
                          className="border-red-500 border-1 border-solid text-red-500 px-10 py-4 mt-10 rounded"
                          title="Eliminar del pedido"
                          onClick={() => {
                            borrarDePedido(lote.id, setPedido, setCantidades);
                          }}
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                  <p className="text-16 font-semibold">Total a pagar = {calcularTotal()} </p>
                </div>
                <div className="md:w-[30%] w-full">
                  <Checkout monto={calcularTotal()} />
                </div>
              </>
            ) : (
              <p>No hay pedidos disponibles.</p>
            )}

            <div>
              <DialogClose className="top-[-70] right-10 text-black absolute" asChild>
                <button className="text-30 font-bold">X</button>
              </DialogClose>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog >
  );
}
