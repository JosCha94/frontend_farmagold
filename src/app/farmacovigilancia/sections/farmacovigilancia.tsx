'use client'
import { useEffect, useState } from "react";
import Banner from "@/components/banner";

export default function Farmacovigilancia() {
  const [formData, setFormData] = useState<{ [key: string]: string | null }>({});
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/show_page/farmacovigilancia', {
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
      <div className="container py-80 ">
        <h2 className="mb-40 text-center">{formData.tituloFarmacovigilancia}</h2>
        <p className="">
          {formData.textoFarmacovigilancia}
        </p>
      </div>
    </>
  );
}
