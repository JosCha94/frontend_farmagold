import Banner from "@/components/banner";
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

async function getData() {
  try {
    const response = await fetch('http://localhost:8000/api/pages/show/farmacovigilancia', {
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
      <div className="container py-80 ">
        <h2 className="mb-40 text-center md:text-60 text-30">{formData.tituloFarmacovigilancia}</h2>
        <p className="">
          {formData.textoFarmacovigilancia}
        </p>
      </div>
    </section>
  );
}

