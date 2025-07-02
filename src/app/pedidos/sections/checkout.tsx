'use client';
import { useEffect, useRef, useState } from "react";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";

import { loadStripe } from "@stripe/stripe-js";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import FormEnvio from "./form_envio";
import Swal from 'sweetalert2';
import Loader from "@/components/loader";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import Link from "next/link";


const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY ?? "");


interface Props {
  setVerPedido: React.Dispatch<React.SetStateAction<boolean>>
  monto: number;
  realizarPedido: boolean;
  setRealizarPedido: React.Dispatch<React.SetStateAction<boolean>>
}

export default function Checkout({ setVerPedido, monto, realizarPedido, setRealizarPedido }: Props) {
  const { pedido, setPedido, setCantidades } = useAuth();
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [tyc, setTyc] = useState(false);
  const [dataEnvio, setDataEnvio] = useState({
    direccion: "",
    referencia: "",
    departamento: { id: 0, nombre: "" },
    provincia: { id: 0, nombre: "" },
    distrito: { id: 0, nombre: "" },
    telefono: "",
  });
  const timerRef = useRef<NodeJS.Timeout | null>(null);


  useEffect(() => {
    if (!realizarPedido) {
      setClientSecret(null)
    }

  }, [realizarPedido])


  useEffect(() => {
    if (clientSecret) {
      // Cuando se genera el clientSecret, inicia el temporizador de 10 minutos
      timerRef.current = setTimeout(() => {
        setVerPedido(false);
      }, 600000); // 10 minutos en ms
    }
    // Limpia el temporizador si el componente se desmonta o clientSecret cambia
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [clientSecret]);


  interface DataPago {
    metodo: string;
    monto: number;
    estado: string;
    codigo_transaccion: string;
  }

  const crearIntentoDePago = async () => {

    if (isLoading) return;
    setIsLoading(true);
    try {
      const reservaBody = {
        lotes: pedido.map((item) => ({
          lote: item.id,
          cantidad: item.cantidad,
        })),
      };

      const reservaRes = await fetch("http://localhost:8000/api/lotes/reservar", {
        method: "POST",
        credentials: 'include',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(reservaBody),
      });

      const dataReserva = await reservaRes.json();
      if (!reservaRes.ok) {
        throw (dataReserva.message || reservaRes.statusText);
      }

      if (dataReserva.status === 0) {
        Swal.fire('Atención', dataReserva.message, 'warning');
        setIsLoading(false);
        return;
      }
      const montoTotal = dataReserva.monto;
      console.log("Monto total:", montoTotal);


      const res = await fetch("http://localhost:8000/api/create-payment-intent", {
        method: "POST",
        credentials: 'include',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: montoTotal * 100,
        }),
      });

      const data = await res.json();
      setClientSecret(data.clientSecret);

      // console.log("Client Secret:", dataEnvio.departamento);

    } catch (error) {
      console.error("Error:", error);
      Swal.fire('Error', 'Hubo un error al procesar el pedido', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const registrarCompra = async (dataPago: DataPago) => {
    try {
      const body = {
        lotes: pedido.map((item) => ({
          lote: item.id,
          cantidad: item.cantidad,
        })),
        envio: {
          direccion: dataEnvio.departamento.nombre + '-' + dataEnvio.provincia.nombre + '-' + dataEnvio.distrito.nombre + '-' + dataEnvio.direccion,
          referencia: dataEnvio.referencia,
          telefono: dataEnvio.telefono,
        },
        pago: {
          metodo: dataPago.metodo,
          monto: dataPago.monto,
          estado: dataPago.estado,
          codigo_transaccion: dataPago.codigo_transaccion,
        }
      };

      const res = await fetch(`http://localhost:8000/api/lotes/registerCompra`, {
        method: "POST",
        credentials: 'include',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || res.statusText);
      }

      Swal.fire('¡Éxito!', 'Compra exitosa', 'success');
      setPedido([]);
      setCantidades({});
      setTimeout(() => {
        setVerPedido(false);
      }, 3000);
    } catch (error) {
      console.error('Error:', error);
      Swal.fire('Error', 'Hubo un error al registrar la compra', 'error');
    }
  };

  const appearance = { theme: 'stripe' as const };

  const CheckoutFormInner = () => {
    const stripe = useStripe();
    const elements = useElements();
    const [isLoading2, setIsLoading2] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      try {
        if (!stripe || !elements) return;
        setIsLoading2(true);
        const result = await stripe.confirmPayment({
          elements,
          redirect: 'if_required',
        });

        if (result.error) {
          Swal.fire('Error', result.error.message, 'error');
        } else if (result.paymentIntent?.status === 'succeeded') {
          const tipoMetodo = result.paymentIntent?.payment_method_types?.[0] || '';
          const Pago = {
            metodo: tipoMetodo,
            monto: result.paymentIntent?.amount,
            estado: result.paymentIntent?.status,
            codigo_transaccion: result.paymentIntent?.id,
          }
          await registrarCompra(Pago);
        }
      } catch (error) {
        console.error('Error:', error);
        Swal.fire('Error', 'Hubo un error al procesar el pago', 'error');
      } finally {
        setIsLoading2(false); // Desactivar loading al final del proceso
      }
    };

    return (
      <form onSubmit={handleSubmit}>
        <h3 className="my-20">Datos del Pago</h3>
        <PaymentElement />
        {!isLoading2 ? (
          <Button variant={'silver2'} size={'silver'} className="w-full h-60 mt-20" type="submit" disabled={!stripe}>
            Pagar S/.{`${monto.toFixed(2)}`}
          </Button>
        ) : (
          <Loader text="Procesando pago" />
        )}
      </form>
    );
  };

  const validarDataEnvio = () => {
    return (
      dataEnvio.direccion.trim() !== "" &&
      dataEnvio.referencia.trim() !== "" &&
      dataEnvio.telefono.trim() !== "" &&
      dataEnvio.departamento && dataEnvio.departamento.nombre &&
      dataEnvio.provincia && dataEnvio.provincia.nombre &&
      dataEnvio.distrito && dataEnvio.distrito.nombre
    );
  };

  return (
    <div className="mt-10">
      {!clientSecret && monto > 0 && (
        <>
          <FormEnvio dataEnvio={dataEnvio} setDataEnvio={setDataEnvio} />
          <div className="flex items-center gap-10 [&_*]:text-14 mt-20">
            <Checkbox id="terms" className="w-15 h-15 bg-gray" onCheckedChange={() => setTyc(!tyc)} />
            <Label htmlFor="terms" className="font-Roboto">He leido y acepto los <Link href="/terminos-condiciones" className="underline">terminos y condiciones</Link></Label>
          </div>
          {!isLoading ? (
            <Button variant={'silver2'} size={'silver'} className=" text-black text-14 px-8 !py-8 rounded mt-20 !border-1 !border-solid !border-black" disabled={!tyc}
              onClick={() => {
                if (validarDataEnvio()) {
                  setRealizarPedido(true)
                  crearIntentoDePago();
                } else {
                  Swal.fire('Advertencia', 'Por favor, completa todos los campos de envío.', 'warning');
                }
              }}
            >
              Realizar Pedido
            </Button>
          ) : (
            <Loader text="Procesando datos" />
          )}
        </>
      )}

      {clientSecret && (
        <Elements stripe={stripePromise} options={{ clientSecret, appearance }}>
          <CheckoutFormInner />
        </Elements>
      )}
    </div>
  );
}