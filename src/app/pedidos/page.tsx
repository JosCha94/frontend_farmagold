import Categorias from "./sections/categorias";
import Lotes from "./sections/lotes";
import Productos from "./sections/productos";
import Pedidos from "./sections/pedidos";
import Login from "./sections/login";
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
      throw new Error('Error al obtener los datos');
    }

    const data = await response.json();
    const dataFiltrada = data.data.filter((categoria: Categoria) => categoria.estado !== 0);
    return dataFiltrada || [];

  } catch (error) {
    console.error('Error al obtener los datos:', error);
    return [];
  }
}

export default async function Page() {
  const categorias = await getCategorias();
  return (
    <>

      <Login />

      <section className="container pt-120 min-h-screen max-h-auto">
        <Categorias categorias={categorias} />


        <Productos />


        <Lotes />

        <Pedidos />
      </section>
    </>
  );

}