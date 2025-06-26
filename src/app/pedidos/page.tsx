import AreaCompra from "./sections/area_compra";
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

export default async function Page() {

  return (
    <section className="w-full overflow-x-hidden h-auto pb-60 ">
      <Login />
      <AreaCompra />
    </section>
  );

}