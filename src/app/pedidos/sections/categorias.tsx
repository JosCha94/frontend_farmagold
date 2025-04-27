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
  // const [categorias, setCategorias] = useState<Categoria[]>([]);
  // const [error, setError] = useState<string | null>(null);

  // useEffect(() => {
  //   if (loged !== null) {
  //     const fetchCategorias = async () => {
  //       try {
  //         const res = await fetch("http://127.0.0.1:8000/api/categorias/listar");

  //         if (!res.ok) {
  //           throw new Error(`Error en la solicitud: ${res.statusText}`);
  //         }

  //         const data = await res.json();
  //         const dataFiltrada = data.data.filter((categoria: Categoria) => categoria.estado !== 0);
  //         setCategorias(dataFiltrada);
  //       } catch (err) {
  //         setError((err as Error).message);
  //       }
  //     };

  //     fetchCategorias();
  //   }
  // }, [loged]);

  // if (error) return <p>Error: {error}</p>;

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
