import User from "./sections/user";
import Pedidos from "./sections/pedidos";
import Login from "@/components/login";
import type { Metadata } from "next";

export const generateMetadata = (): Metadata => {
  const pageTitle = "Cuenta - Farmagold";
  const pageDescription =
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.";
  return {
    title: pageTitle,
    description: pageDescription,
  };
};

export default async function Page() {

  return (
    <section className="container w-full  pb-60 bg-white">
      <Login title="Iniciar sesión" />
      <div className="flex md:flex-row flex-col gap-20">
        <div className="md:w-[30%] w-full h-full">
          <User />
        </div>
        <div className="md:w-[70%] w-full h-full pt-120">
          <Pedidos />
        </div>
      </div>

    </section >
  );

}