'use client'
// import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
interface Categoria {
  id: number;
  nombre: string;
  estado: number;
}

interface CategoriasProps {
  categorias: Categoria[];

}

export default function Categorias({ categorias }: CategoriasProps) {
  const { loged, setCategoriaId, setProductoId } = useAuth();

  if (loged === null) return null;

  return (

    <div className="flex justify-around gap-20 w-fit mx-auto">
      {categorias.length > 0 ? (
        categorias.map((categoria) => (
          <button
            key={categoria.id}
            className="categoria-btn"
            onClick={() => {
              setCategoriaId(categoria.id)
              setProductoId(null)
            }}
          >
            {categoria.nombre}
          </button>
        ))
      ) : (
        <p>Cargando categorías...</p>
      )}
    </div>
  );
}
