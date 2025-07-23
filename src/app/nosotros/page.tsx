import type { Metadata } from "next";
import Banner from "@/components/banner";
import QuienesSomos from "./sections/quienesSomos";
import Historia from "./sections/historia";
import MisionVision from "./sections/misionVision";
import Valores from "./sections/valores";
import Certificados from "./sections/certificados";

export const generateMetadata = (): Metadata => {
  const pageTitle = "Nosotros - Farmagold";
  const pageDescription =
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.";
  return {
    title: pageTitle,
    description: pageDescription,
  };
};

async function getData() {
  try {
    const response = await fetch('http://localhost:8000/api/pages/show/nosotros', {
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
    return JSON.parse(data[0].contenido) || {};
  } catch (error) {
    console.error('Error:', error);
    return {}; // Devuelve un objeto vacío en caso de error
  }
}


export default async function Page() {
  const formData = await getData();
  return (
    <section className="bg-white">
      <Banner title={formData.tituloBanner || ''}
        image={formData.pictureBanner || '/placeholder.jpg'} />
      <QuienesSomos
        titulo={formData.tituloSomos || ''}
        texto={formData.textoSomos || ''}
        imagen={formData.pictureSomos || '/placeholder.jpg'} />
      <Historia
        imagen={formData.pictureHistoria || '/placeholder.jpg'}
        titulo={formData.tituloHistoria || ''}
        lista={Array.isArray(formData.listaHistoria)
          ? formData.listaHistoria
          : []}
      />
      <MisionVision
        imagen={formData.pictureMV || '/placeholder.jpg'}
        mision={formData.textoMision || ''}
        vision={formData.textoVision || ''}
      />
      <Valores
        titulo={formData.tituloValores || ''}
        subtitulo={formData.subtituloValores || ''}
        lista={Array.isArray(formData.valores)
          ? formData.valores
          : []}
      />
      <Certificados
        titulo={formData.tituloCertificado || ''}
        texto={formData.textoCertificado || ''}
        lista={Array.isArray(formData.imgCertificado)
          ? formData.imgCertificado
          : []}
      />
    </section>
  );

}