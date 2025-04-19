'use client'
import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Categorias from "./categorias";
import Lotes from "./lotes";
import Productos from "./productos";
import Pedidos from "./pedidos";
import Login from "./login";


export default function PagePedidos() {
  const { loged } = useAuth();
  const [categoriaId, setCategoriaId] = useState<number | null>(
    null
  );
  const [productoId, setProductoId] = useState<number | null>(
    null
  );
  const [cantidades, setCantidades] = useState<{ [key: number]: { cantidad: number } }>({});


  return (
    <>

      <Login />
      {loged != null && (
        <section className="container pt-120 min-h-screen max-h-auto">
          <Categorias setCategoriaId={setCategoriaId} setProductoId={setProductoId} />

          {categoriaId && (
            <Productos
              categoriaId={categoriaId!}
              setProductoId={setProductoId}
            />
          )}
          {productoId != null && (
            <Lotes
              productoId={productoId!}
              cantidades={cantidades}
              setCantidades={setCantidades}

            />
          )}
          <Pedidos
            cantidades={cantidades}
            setCantidades={setCantidades}

          />
        </section>
      )}
    </>
  );
}

