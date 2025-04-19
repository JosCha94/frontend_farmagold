'use client';
import Image from "next/image";
import Banner from "@/components/banner";
import { useEffect, useState } from "react";

export default function Proveedores() {

  const [formData, setFormData] = useState<{ [key: string]: string | null }>({});
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/show_page/proveedores', {
          headers: {
            'Content-Type': 'application/json',
          }
        });

        if (!response.ok) {
          throw new Error('Error al guardar los datos');
        }
        const data = await response.json();
        // console.log('Datos guardados con éxito:', data[0].contenido);
        setFormData(JSON.parse(data[0].contenido) || {});
      } catch (error) {
        console.error('Error al guardar los datos:', error);
      }
    };

    fetchData();
  }, [formData]);
  return (
    <>
      <Banner title={formData.tituloBanner || ''}
        image={formData.pictureBanner || '/placeholder.jpg'} />
      <section className="container flex flex-wrap justify-center gap-x-80 gap-y-50 mt-59 py-20">
        {Array.isArray(formData.imgProveedor) && formData.imgProveedor.map((src, index) => (
          <Image
            key={index}
            src={src}
            alt={`Imagen Proveedor ${index + 1}`}
            width={200}
            height={200}
            className="w-200 h-200 object-contain"
          />
        ))}
      </section>
    </>
  );
}
