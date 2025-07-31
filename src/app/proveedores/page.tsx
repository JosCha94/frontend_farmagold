import Image from "next/image";
import Banner from "@/components/banner";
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

async function getData() {
  try {
    const response = await fetch('http://localhost:8000/api/pages/show/proveedores', {
      headers: {
        'Content-Type': 'application/json',
      },
      // cache: 'force-cache',
    });

    if (!response.ok) {
      throw new Error('Error al obtener los datos');
    }

    const data = await response.json();

    const contenido = JSON.parse(data[0].contenido) || {};
    console.log('Datos recibidos:', contenido);
    return contenido;
  } catch (error) {
    console.error('Error al obtener los datos:', error);
    return {}; // Devuelve un objeto vacío en caso de error
  }
}


export default async function Page() {
  const formData = await getData();
  return (
    <section className="bg-white">
      <Banner title={formData.tituloBanner || ''}
        image={formData.pictureBanner || '/placeholder.jpg'} />
      <section className="container flex flex-wrap justify-center gap-x-80 gap-y-50 mt-59 py-20">
        {Array.isArray(formData.imgProveedor) && formData.imgProveedor.map((src: string, index: number) => (
          <Image
            key={index}
            src={`http://localhost:8000/storage/${src.img}`}
            alt={src.txt}
            width={200}
            height={200}
            className="w-200 h-200 object-contain"
          />

        ))}
      </section>
    </section>

  );
}
