import Banner from "@/components/banner";

export const metadata = {
  title: "Contacto - Farmagold",
  description:
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.",
};

// Realizamos el fetch directamente en el servidor
async function getData() {
  try {
    const response = await fetch('http://localhost:8000/api/pages/show/contacto', {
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
      <Banner
        title={formData.tituloBanner || ''}
        image={formData.pictureBanner || '/placeholder.jpg'}
      />
      <div className="w-full">
        <div className="w-full h-full">
          <div className="container flex md:flex-row flex-col md:gap-0 gap-30 justify-between py-40 bg-white/50">
            <div className="flex flex-col gap-20">
              {Array.isArray(formData.links) &&
                (formData.links as { ico: string; txt: string; link: string; tipo: string }[]).map(
                  (item: { ico: string; txt: string; link: string; tipo: string }, index: number) => (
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
                  )
                )}
            </div>
            <p className="md:text-40 text-30 font-semibold">Siguenos en:</p>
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
      </div>
    </section>
  );
}