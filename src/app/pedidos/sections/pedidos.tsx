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
  const [error, setError] = useState<string | null>(null);

  const listarLotes = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/lotes/listar`);
      if (!res.ok) {
        throw new Error(`Error en la solicitud: ${res.statusText}`);
      }
      const result = await res.json();
      setData(result.data);
      // console.log(result.data);
    } catch (err) {
      setError((err as Error).message);
      console.log(error);
    }
  };

  const realizarPedido = async () => {
    try {
      // Paso 1: Reservar el stock
      const reservaBody = {
        lotes: pedido.map((item) => ({
          lote: item.id,
          cantidad: item.cantidad,
        })),
      };

      const reservaRes = await fetch("http://127.0.0.1:8000/api/lotes/reservar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${loged?.token}`,
        },
        body: JSON.stringify(reservaBody),
      });

      if (!reservaRes.ok) {
        const errorData = await reservaRes.json();
        console.error("Error al reservar stock:", errorData);
        throw new Error(errorData.message || "Error al reservar el stock");
      }

      const reservaData = await reservaRes.json();
      console.log("Stock reservado:", reservaData);


      // Paso 2: Pasarela de pago
      const pagoBody = {
        // amount: calcularTotal() * 100, // Convertir a centavos si es necesario
        // currency: "USD", // Cambiar según la moneda que uses
        // description: "Pago de pedido en Farmagold",
        lotes: pedido.map((item) => ({
          lote: item.id,
          cantidad: item.cantidad,
        })),
      };

      const pagoRes = await fetch("http://127.0.0.1:8000/api/lotes/simularCompra", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${loged?.token}`, // Token de autenticación para la pasarela de pago
        },
        body: JSON.stringify(pagoBody),
      });

      if (!pagoRes.ok) {
        const errorData = await pagoRes.json();
        console.error("Error en el pago:", errorData);

        // Liberar el stock reservado si el pago falla
        await fetch("http://127.0.0.1:8000/api/liberarStock", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${loged?.token}`,
          },
          body: JSON.stringify({
            lotes: reservaBody.lotes,
            estado: 1,
          }),
        });

        throw new Error(errorData.message || "Error al procesar el pago");
      }

      const pagoData = await pagoRes.json();
      console.log("Pago exitoso:", pagoData);


      // Paso 3: Registrar la compra
      const body = {
        lotes: pedido.map((item) => ({
          lote: item.id,
          cantidad: item.cantidad,
        })),
      };

      const res = await fetch(`http://127.0.0.1:8000/api/lotes/registerCompra`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${loged?.token}`,
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const errorData = await res.json(); // <-- leer detalle del error
        console.error('Error del servidor:', errorData);
        throw new Error(errorData.message || res.statusText);
      }

      const data = await res.json();
      console.log(data);
      setPedido([]);
      setCantidades({});
      await fetch("http://127.0.0.1:8000/api/liberarStock", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${loged?.token}`,
        },
        body: JSON.stringify({
          lotes: reservaBody.lotes,
          estado: 1,
        }),
      });
    } catch (error) {
      console.error('Error:', error);
      alert('Hubo un error al hacer el pedido');
    }
  }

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

        <div className="w-screen flex md:flex-row flex-col overflow-y-auto bg-white">
          <div className="min-h-screen max-h-auto w-screen relative">
            {pedido.length > 0 ? (
              <>
                {lotesConCantidad.map((lote) => (
                  <div key={lote.id}>

                    <p>Descripción: {lote.descripcion}</p>
                    <p>Stock: {lote.stock}</p>
                    <p>Vencimiento: {lote.vencimiento}</p>
                    <p>Precio: {lote.precio_venta}</p>
                    <p>Cantidad:
                      <input
                        type="number"
                        placeholder="0"
                        className="w-50 mt-10"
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
                      className="bg-red-500 text-white px-10 py-4 mt-10 rounded"
                      title="Eliminar del pedido"
                      onClick={() => {
                        borrarDePedido(lote.id, setPedido, setCantidades);
                      }}
                    >
                      Eliminar
                    </button>
                  </div>
                ))}
                <p>Total a pagar = {calcularTotal()} </p>

                {calcularTotal() > 0 && (
                  <Button variant="default" className="bg-green-500 text-white px-10 py-4 h-45 mt-10 rounded" onClick={realizarPedido}>Realizar Pedido</Button>
                )}
              </>
            ) : (
              <p>No hay pedidos disponibles.</p>
            )}

            <div>
              <DialogClose className="top-10 right-20 text-white absolute top-15 right-15" asChild>
                <button className="text-30 font-bold">X</button>
              </DialogClose>
            </div>

          </div>



        </div>
      </DialogContent>
    </Dialog >
  );
}
