/* eslint-disable @next/next/no-img-element */
import React from "react";
import Farmacovigilancia from "./sections/farmacovigilancia";
import type { Metadata } from "next";

export const generateMetadata = (): Metadata => {
  const pageTitle = "Farmacovigilancia - Farmagold";
  const pageDescription =
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.";
  return {
    title: pageTitle,
    description: pageDescription,
  };
};

export default function Page() {
  return (

    <Farmacovigilancia />

  );
}
