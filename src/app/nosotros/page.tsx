import type { Metadata } from "next";
import PageNosotros from "./sections/page";

export const generateMetadata = (): Metadata => {
  const pageTitle = "Nosotros - Farmagold";
  const pageDescription =
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.";
  return {
    title: pageTitle,
    description: pageDescription,
  };
};



export default function Page() {

  return (
    <PageNosotros />
  );

}