import type { Metadata } from "next";
import PageHome from "./sections/page";

export const generateMetadata = (): Metadata => {
  const pageTitle = "Inicio - Farmagold";
  const padeDescription =
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.";
  return {
    title: pageTitle,
    description: padeDescription,
  };
};

export default function Page() {

  return (
    <PageHome />
  );

}