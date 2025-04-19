'use client'
import { useEffect, useState } from "react";
import Banner from "@/components/banner";


export default function ContactoPage() {
  const [formData, setFormData] = useState<{ [key: string]: string | null }>({});
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/show_page/contacto', {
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
      <section className="w-full">
        <div className="w-full h-full">
          <div className="container flex justify-between py-40 bg-white/50">
            <div className="flex flex-col gap-20">
              {Array.isArray(formData.links) &&
                (formData.links as { ico: string; txt: string; link: string; tipo: string }[]).map((item: { ico: string; txt: string; link: string; tipo: string }, index: number) => (
                  <a
                    key={index}
                    href={
                      item.tipo === 'correo'
                        ? `mailto:${item.link}`
                        : item.tipo === 'telefono'
                          ? `tel:${item.link}`
                          : item.link
                    }
                    target="_blank"
                    className="font-500 text-17 leading-104% flex items-center gap-10"
                  >
                    <span
                      className="w-30 h-30 bg-contain bg-no-repeat"
                      style={{ backgroundImage: `url(${item.ico})` }}
                    ></span>
                    {item.txt}
                  </a>
                ))}
            </div>
            <p className="text-40 font-semibold">Siguenos en:</p>
          </div>
        </div>

        <div className="overflow-hidden relative">
          <iframe
            className="border-0 h-400 w-full"
            src={formData.pictureMapa || '/placeholder.jpg'}
            width="1200"
            height="450"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps"
          ></iframe>
        </div>
      </section>
    </>
  );
}
