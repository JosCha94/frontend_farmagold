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
    <section className="container w-full  pb-60 ">
      <Login title="Iniciar sesión" />
      <div className="flex gap-20">
        <div className="w-[30%] h-full">
          <User />
        </div>
        <div className="w-[70%] h-full pt-120">
          <Pedidos />
        </div>
      </div>

    </section >
  );

}