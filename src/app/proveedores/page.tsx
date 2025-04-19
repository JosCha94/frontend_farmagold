/* eslint-disable @next/next/no-img-element */
import React from "react";
import Proveedores from "./sections/proveedores";
import type { Metadata } from "next";

export const generateMetadata = (): Metadata => {
  const pageTitle = "Proveedores - Farmagold";
  const pageDescription =
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.";
  return {
    title: pageTitle,
    description: pageDescription,
  };
};
export default function Page() {
  return (

    <Proveedores />

  );
}
