'use client';
import Image from "next/image";
import Banner from "@/components/banner";
import { useEffect, useState } from "react";

export default function Proveedores() {

  const [formData, setFormData] = useState<{ [key: string]: string | null }>({});
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/pages/show/proveedores', {
          headers: {
            'Content-Type': 'application/json',
          }
        });

        if (!response.ok) {
          throw new Error('Error al guardar los datos');
        }
        const data = await response.json();
        console.log('Datos recibidos:', data);
        setFormData(JSON.parse(data[0].contenido) || {});
      } catch (error) {
        console.error('Error al guardar los datos:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <Banner title={formData.tituloBanner || ''}
        image={formData.pictureBanner || '/placeholder.jpg'} />
      <section className="container flex flex-wrap justify-center gap-x-80 gap-y-50 mt-59 py-20">
        {Array.isArray(formData.imgProveedor) && formData.imgProveedor.map((proveedor, index) => (
          <Image
            key={index}
            src={`http://localhost:8000/storage/${proveedor.img}`}
            alt={proveedor.txt}
            width={200}
            height={200}
            className="w-200 h-200 object-contain"
          />
        ))}
      </section>
    </>
  );
}
