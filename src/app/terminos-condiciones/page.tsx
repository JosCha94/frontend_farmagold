import type { Metadata } from "next";

export const generateMetadata = (): Metadata => {
  const pageTitle = "Terminos y condiciones - Farmagold";
  const padeDescription =
    "Bienvenido a Farmagold, su mejor opción para medicamentos y productos de tocador.";
  return {
    title: pageTitle,
    description: padeDescription,
  };
};

async function getData() {
  try {
    const response = await fetch('http://localhost:8000/api/pages/show/terminosCondiciones', {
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
      data: JSON.parse(data[0]?.contenido || "{}"),
    };
  } catch (error) {
    console.error('Error:', error);
    return {}; // Devuelve un objeto vacío en caso de error
  }
}

export default async function page() {
  const formData2 = await getData();
  const titulo = formData2.data.tituloBanner
  const parrafos = formData2.data.links || [];
  console.log("Datos enviados a Terminos y Condiciones:", formData2.data.links);
  return (
    <section className="container mt-86 py-60 bg-white">
      {titulo && (
        <h1 className="text-black">{titulo}</h1>
      )}
      {Array.isArray(parrafos) && parrafos.length > 0 &&
        parrafos.map((item: { title?: string; txt?: string }, index: number) => (
          <div className=" mt-30 grid gap-y-20" key={index}>
            {item.title && (
              <h3 className="">{item.title}</h3>
            )}
            {item.txt && (
              <p>{item.txt}</p>
            )}
          </div>
        ))}
    </section>
  )
}


