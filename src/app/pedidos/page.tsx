// import Categorias from "./sections/categorias";
// import Lotes from "./sections/lotes";
// import Productos from "./sections/productos";
// import Pedidos from "./sections/pedidos";
import AreaCompra from "./sections/area_compra";
import Login from "./sections/login";
// import { useAuth } from "@/context/AuthContext";
import type { Metadata } from "next";
export const generateMetadata = (): Metadata => {
  const pageTitle = "Pedidos - Farmagold";
  const pageDescription =
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.";
  return {
    title: pageTitle,
    description: pageDescription,
  };
};

interface Categoria {
  id: number;
  nombre: string;
  estado: number;
}

async function getCategorias() {
  try {
    const response = await fetch('http://127.0.0.1:8000/api/categorias/listar', {
      headers: {
        'Content-Type': 'application/json',
      },
      // cache: 'force-cache',
    });

    if (!response.ok) {
      const errorData = await response.json(); // <-- leer detalle del error
      console.error('Error del servidor:', errorData);
      throw new Error(errorData.message || response.statusText);
    }

    const data = await response.json();
    const dataFiltrada = data.data.filter((categoria: Categoria) => categoria.estado !== 0);
    return dataFiltrada || [];

  } catch (error) {
    console.error('Error:', error);
    return [];
  }
}

export default async function Page() {
  const categorias = await getCategorias();
  return (
    <section className="w-full overflow-x-hidden h-auto pb-60 ">

      <Login />
      <AreaCompra categorias={categorias} />


    </section>
  );

}