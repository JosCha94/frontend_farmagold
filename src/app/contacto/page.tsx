import ContactoPage from "./sections/contacto";
import type { Metadata } from "next";

export const generateMetadata = (): Metadata => {
  const pageTitle = "Contacto - Farmagold";
  const pageDescription =
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.";
  return {
    title: pageTitle,
    description: pageDescription,
  };
};

export default function Page() {
  return (

    <ContactoPage />

  );
}
