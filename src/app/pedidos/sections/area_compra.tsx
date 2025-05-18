"use client";

import { useAuth } from "@/context/AuthContext";
import Categorias from "./categorias";
import Productos from "./productos";
import Lotes from "./lotes";
import Pedidos from "./pedidos";


interface Categoria {
  id: number;
  nombre: string;
  estado: number;
}

export default function AreaCompra({ categorias }: { categorias: Categoria[] }) {
  const { loged } = useAuth();

  if (!loged) {
    return '';
  }

  return (
    <section className="container pt-120 min-h-screen max-h-auto ">
      <Categorias categorias={categorias} />
      <Productos />
      <Lotes />
      <Pedidos />
    </section>
  );
}