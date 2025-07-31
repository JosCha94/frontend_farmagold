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
  setLotes: React.Dispatch<React.SetStateAction<Lote[]>>; // ✅ Requerido

}

interface Lote {
  id: number;
  descripcion: string;
  stock_disponible: number;
  vencimiento: string;
  precio_venta: number;
  id_Presentacion: number;
  id_Marca: number
  presentacion: string;
  cantidad_por_presentacion: number;
  presentacion_comercial: string;
  unidad_medida: string;
  forma_farmaceutica: string;
  concentracion: string;
  Marca: string;
  lote?: string; // Agregado para evitar el error de propiedad inexistente
}

export default function Categorias({ categorias, setLotes }: CategoriasProps) {
  const { loged, categoriaId, setCategoriaId, setProductoId } = useAuth();

  if (loged === null) return null;

  return (
    <>
      <p className="text-14 font-semibold text-center mb-10">Selecciona una categoria</p>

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
                setLotes([]); // Limpiar lotes al cambiar de categoría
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
