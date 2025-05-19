'use client';
import { useEffect, useRef, useState } from "react";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import FormEnvio from "./form_envio";
import Swal from 'sweetalert2';
import Image from "next/image";


const stripePromise = loadStripe('pk_test_51RNeDFHCR51ireaQAJPmizT651W4o7DODrv4N1KwIWwxX0gQAUxJ0E5zjua9uBnBHnKeuPcKIzJTs4uCy3Vi9cNt00plf0NGh7');

interface Props {
  setVerPedido: React.Dispatch<React.SetStateAction<boolean>>
  monto: number;
}

export default function Checkout({ setVerPedido, monto }: Props) {
  const { loged, pedido, setPedido, setCantidades } = useAuth();
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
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
        throw new Error(errorData.message || "Error al reservar el stock");
      }

      const res = await fetch("http://127.0.0.1:8000/api/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${loged?.token}`,
        },
        body: JSON.stringify({
          amount: monto * 100,
        }),
      });

      const data = await res.json();
      setClientSecret(data.clientSecret);

      console.log("Client Secret:", dataEnvio.departamento);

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

      const res = await fetch(`http://127.0.0.1:8000/api/lotes/registerCompra`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${loged?.token}`,
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || res.statusText);
      }

      await fetch("http://127.0.0.1:8000/api/liberarStock", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${loged?.token}`,
        },
        body: JSON.stringify({
          lotes: body.lotes,
          estado: 1,
        }),
      });

      Swal.fire('¡Éxito!', 'Compra exitosa', 'success');
      setPedido([]);
      setCantidades({});
    } catch (error) {
      console.error('Error:', error);
      Swal.fire('Error', 'Hubo un error al registrar la compra', 'error');
    }
  };

  const appearance = { theme: 'stripe' as const };

  const CheckoutFormInner = () => {
    const stripe = useStripe();
    const elements = useElements();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      try {

        if (!stripe || !elements) return;

        const result = await stripe.confirmPayment({
          elements,
          redirect: 'if_required',
        });

        if (result.error) {
          Swal.fire('Error', result.error.message, 'error');
        } else if (result.paymentIntent?.status === 'succeeded') {
          setIsLoading(true);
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
        setIsLoading(false); // Desactivar loading al final del proceso
      }
    };

    return (
      <form onSubmit={handleSubmit}>
        <h3 className="my-20">Datos del Pago</h3>
        <PaymentElement />
        {!isLoading ? (
          <Button variant={'silver2'} size={'silver'} className="w-full h-60 mt-20" type="submit" disabled={!stripe}>
            Pagar ${monto}
          </Button>) : (
          <Image
            src="/loading.gif"
            alt="Loading..."
            width={100}
            height={100}
            className="w-50 h-50 mt-20"
          />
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
          {!isLoading ? (
            <Button variant={'silver2'} size={'silver'} className=" text-black text-14 px-8 !py-8 rounded mt-20 !border-1 !border-solid !border-black"
              onClick={() => {
                if (validarDataEnvio()) {
                  crearIntentoDePago();
                } else {
                  Swal.fire('Advertencia', 'Por favor, completa todos los campos de envío.', 'warning');
                }
              }}
            >
              Realizar Pedido
            </Button>
          ) : (
            <Image
              src="/loading.gif"
              alt="Loading..."
              width={100}
              height={100}
              className="w-50 h-50 mt-20"
            />
          )}
        </>
      )}

      {clientSecret && (
        <Elements stripe={stripePromise} options={{ clientSecret, appearance }}>
          <CheckoutFormInner />
        </Elements>
      )}

      {/* {isLoading && (
        <div className="flex justify-center items-center">
          <Image
            src="/loading.gif"
            alt="Loading..."
            width={100}
            height={100}
            className="w-50 h-50 mt-20"
          />
        </div>
      )} */}
    </div>
  );
}