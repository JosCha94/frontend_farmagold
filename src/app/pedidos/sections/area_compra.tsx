"use client";

import { useAuth } from "@/context/AuthContext";
import Categorias from "./categorias";
import Productos from "./productos";
import Lotes from "./lotes";
import Pedido from "./pedidos";
import { useState } from "react";
import { Button } from "@/components/ui/button";


interface Categoria {
  id: number;
  nombre: string;
  estado: number;
}

export default function AreaCompra({ categorias }: { categorias: Categoria[] }) {
  const { loged, pedido } = useAuth();
  const [verPedido, setVerPedido] = useState(false);
  if (!loged) {
    return '';
  }

  return (
    <section className="container pt-120 min-h-screen max-h-auto relative">
      <Categorias categorias={categorias} />
      <Productos />
      <Lotes />
      {pedido.length > 0 ? (
        <Button variant="default" className=" h-45 fixed top-100 right-30"
          onClick={() => setVerPedido(true)}>Ver Pedido</Button>
      ) : ('')}
      {verPedido ? (
        <Pedido verPedido={verPedido} setVerPedido={setVerPedido} />
      ) : ('')}
    </section>
  );
}