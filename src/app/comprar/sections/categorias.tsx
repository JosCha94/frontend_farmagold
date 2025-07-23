'use client'
import { Button } from "@/components/ui/button";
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
  const { loged, categoriaId, setCategoriaId, setProductoId } = useAuth();

  if (loged === null) return null;

  return (
    <>
      <p className="text-14 font-semibold text-center mb-5">Selecciona una categoria</p>

      <div className="flex justify-around flex-wrap gap-20 w-fit mx-auto">
        {categorias.length > 0 ? (
          categorias.map((categoria) => (
            <Button
              key={categoria.id}
              variant={"silver"}
              size={"silver"}
              className={`categoria-btn h-30  ${categoriaId === categoria.id ? 'bg-silver' : ''}`}
              onClick={() => {
                setCategoriaId(categoria.id)
                setProductoId({ id: null, nombre: null })
              }}
            >
              {categoria.nombre}
            </Button>
          ))
        ) : (
          <p>Cargando categorías...</p>
        )}
      </div>
    </>
  );
}
