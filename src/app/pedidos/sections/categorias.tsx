// import React from "react";

// interface Categoria {
//   id: number;
//   nombre: string;
// }

// interface CategoriasProps {
//   categorias: Categoria[];
//   onSelectCategoria: (categoriaId: number) => void;
// }

// export default function Categorias({
//   categorias,
//   onSelectCategoria,
// }: CategoriasProps) {
//   return (
//     <div className="flex justify-around gap-20 w-fit mx-auto">
//       {categorias.length > 0 ? (
//         categorias.map((categoria) => (
//           <button
//             key={categoria.id}
//             className="categoria-btn"
//             onClick={() => onSelectCategoria(categoria.id)}
//           >
//             {categoria.nombre}
//           </button>
//         ))
//       ) : (
//         <p>Cargando categorías...</p>
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";

interface Categoria {
  id: number;
  nombre: string;
}

// interface CategoriasProps {
//   onSelectCategoria: (categoriaId: number) => void;
// }

interface CategoriasProps {
  setCategoriaId: React.Dispatch<React.SetStateAction<number | null>>;
  setProductoId: React.Dispatch<React.SetStateAction<number | null>>;
}

export default function Categorias({ setCategoriaId, setProductoId }: CategoriasProps) {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/categorias/listar");

        if (!res.ok) {
          throw new Error(`Error en la solicitud: ${res.statusText}`);
        }

        const data = await res.json();
        setCategorias(data.data);
      } catch (err) {
        setError((err as Error).message);
      }
    };

    fetchCategorias();
  }, []);

  if (error) return <p>Error: {error}</p>;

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
