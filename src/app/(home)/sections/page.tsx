'use client'

import { useEffect, useState } from "react";
import Servicios from "./servicios";
import Banner from "./banner";
import Certificados from "@/app/nosotros/sections/certificados";

// Define las interfaces para los datos
interface HomeData {
  imgBanner?: string[];
  tituloServicios?: string;
  servicios?: { img: string; txt: string }[];
  pictureContacto?: string;
  tituloContacto?: string;
}

interface NosotrosData {
  tituloCertificado?: string;
  textoCertificado?: string;
  imgCertificado?: string[];
}

interface ContactoData {
  links?: { ico: string; txt: string; link: string; tipo: string }[];
  pictureMapa?: string;
}

// Define la estructura completa de formData
interface FormData {
  home: HomeData;
  nosotros: NosotrosData;
  contacto: ContactoData;
}

export default function PageHome() {
  const [formData, setFormData] = useState<FormData>({
    home: {},
    nosotros: {},
    contacto: {},
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/show_page/home,nosotros,contacto', {
          headers: {
            'Content-Type': 'application/json',
          }
        });

        if (!response.ok) {
          throw new Error('Error al guardar los datos');
        }

        const data = await response.json();
        console.log('Datos guardados con éxito:', data[1].contenido);
        // setFormData(JSON.parse(data[0].contenido) || {});
        setFormData({
          home: JSON.parse(data[1].contenido) || {},
          nosotros: JSON.parse(data[2].contenido) || {},
          contacto: JSON.parse(data[0].contenido) || {},
        });
      } catch (error) {
        console.error('Error al guardar los datos:', error);
      }
    };

    fetchData();

  }, []);

  return (
    <>
      <div className="px-38">

        <Banner lista={Array.isArray(formData.home.imgBanner) ? formData.home.imgBanner : []} />

        {/* ------------------ SERVICIOS --------------------- */}

        <Servicios titulo={formData.home.tituloServicios || ''} lista={Array.isArray(formData.home.servicios) ? formData.home.servicios : []} />

        {/* -------------------- CERTIFICADOS -------------------------*/}

        <Certificados
          titulo={formData.nosotros.tituloCertificado || ''}
          texto={formData.nosotros.textoCertificado || ''}
          lista={Array.isArray(formData.nosotros.imgCertificado)
            ? formData.nosotros.imgCertificado
            : []}
        />

        {/* ---------------- CONTACTO --------------- */}
        <div className="w-full pt-80 pb-0">
          <div
            className="w-full h-full bg-cover bg-no-repeat bg-fixed"
            style={{ backgroundImage: `url(${formData.home.pictureContacto})` }}
          >
            <div className="container py-40 bg-white/50">
              <h2 className="mb-40">{formData.home.tituloContacto}</h2>
              <div className="flex flex-col gap-20">
                {Array.isArray(formData.contacto.links) &&
                  (formData.contacto.links as { ico: string; txt: string; link: string; tipo: string }[]).map((item: { ico: string; txt: string; link: string; tipo: string }, index: number) => (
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
            </div>
          </div>

          <div className="overflow-hidden relative">
            <iframe
              className="border-0 h-400 w-full"
              src={formData.contacto.pictureMapa || '/placeholder.jpg'}
              width="1200"
              height="450"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
}
