import type { Metadata } from "next";
import Banner from "./sections/banner";
import Servicios from "./sections/servicios";
import Certificados from "../nosotros/sections/certificados";

export const generateMetadata = (): Metadata => {
  const pageTitle = "Inicio - Farmagold";
  const padeDescription =
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.";
  return {
    title: pageTitle,
    description: padeDescription,
  };
};

async function getData() {
  try {
    const response = await fetch('http://localhost:8000/api/pages/show/home,nosotros,contacto', {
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
    // console.log('Datos guardados con éxito:', data);
    return {
      home: JSON.parse(data[1]?.contenido || "{}"),
      nosotros: JSON.parse(data[2]?.contenido || "{}"),
      contacto: JSON.parse(data[0]?.contenido || "{}"),
    };
  } catch (error) {
    console.error('Error:', error);
    return {}; // Devuelve un objeto vacío en caso de error
  }
}

export default async function Page() {
  const formData = await getData();

  const hasData =
    formData.home &&
    formData.nosotros &&
    formData.contacto;

  if (!hasData) {
    return (
      console.log("Error al cargar los datos. Por favor, verifica tu conexión con el servidor.")
    );
  }
  // console.log("Datos enviados a Certificados:", formData.nosotros);
  return (
    <section className="bg-white">
      <Banner lista={Array.isArray(formData.home?.imgBanner) ? formData.home.imgBanner : []} />
      <div className="px-38">
        {/* ------------------ SERVICIOS --------------------- */}

        <Servicios titulo={formData.home?.tituloServicios || ''} lista={Array.isArray(formData.home.servicios) ? formData.home.servicios : []} />

        {/* -------------------- CERTIFICADOS -------------------------*/}

        <Certificados
          titulo={formData.nosotros?.tituloCertificado || ''}
          texto={formData.nosotros?.textoCertificado || ''}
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
    </section>
  );

}