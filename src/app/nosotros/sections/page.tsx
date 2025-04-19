'use client'
import React, { useEffect, useState } from "react";
import Banner from "@/components/banner";
import QuienesSomos from "./quienesSomos";
import Historia from "./historia";
import MisionVision from "./misionVision";
import Valores from "./valores";
import Certificados from "./certificados";

export default function PageNosotros() {
  const [formData, setFormData] = useState<{ [key: string]: string | null }>({});
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/show_page/nosotros', {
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
  }, []);

  return (
    <>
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
    </ >

  );
}
