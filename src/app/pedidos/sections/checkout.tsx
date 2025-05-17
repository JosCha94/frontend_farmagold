'use client';
import { useState } from "react";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
// import FormEnvio from "./form_envio";


const stripePromise = loadStripe('pk_test_51RNeDFHCR51ireaQAJPmizT651W4o7DODrv4N1KwIWwxX0gQAUxJ0E5zjua9uBnBHnKeuPcKIzJTs4uCy3Vi9cNt00plf0NGh7');

interface Props {
  monto: number;
  onSuccess?: () => void;
}

export default function Checkout({ monto, onSuccess }: Props) {
  const { loged, pedido, setPedido, setCantidades } = useAuth();
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  // const [dataEnvio, setDataEnvio] = useState({
  //   direccion: "",
  //   departamento: "",
  //   provincia: "",
  //   distrito: "",
  //   referencia: "",
  //   telefono: "",
  // });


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

    } catch (error) {
      console.error("Error:", error);
      alert("Hubo un error al procesar el pedido");
    } finally {
      setIsLoading(false);
    }
  };

  const registrarCompra = async () => {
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

    alert("Compra exitosa");
    setPedido([]);
    setCantidades({});
    onSuccess?.();
  };

  const appearance = { theme: 'stripe' as const };

  const CheckoutFormInner = () => {
    const stripe = useStripe();
    const elements = useElements();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!stripe || !elements) return;

      const result = await stripe.confirmPayment({
        elements,
        redirect: 'if_required',
      });

      if (result.error) {
        alert('Error: ' + result.error.message);
      } else if (result.paymentIntent?.status === 'succeeded') {
        console.log(result.paymentIntent);
        // const pago = {
        //   metodo: result.paymentIntent?.payment_method,
        //   monto: result.paymentIntent?.amount,
        //   estado: result.paymentIntent?.status,
        //   codigo_transaccion: result.paymentIntent?.id,
        // };
        // const envio = {
        //   direccion: 'calle',
        //   departamento: 'departamento',
        //   referencia: 'referencia',
        //   telefono: 'telefono',
        // }

        await registrarCompra();
      }
    };

    return (
      <form onSubmit={handleSubmit}>
        <PaymentElement />
        <button type="submit" disabled={!stripe}>
          Pagar ${monto}
        </button>
      </form>
    );
  };

  return (
    <div className="mt-10">
      {!clientSecret && monto > 0 && (
        <>


          {/* <FormEnvio setDataEnvio={setDataEnvio} /> */}
          <Button variant={'silver'} size={'silver'} className=" text-black text-14 px-4 py-2 rounded" onClick={crearIntentoDePago}>
            Realizar Pedido
          </Button>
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