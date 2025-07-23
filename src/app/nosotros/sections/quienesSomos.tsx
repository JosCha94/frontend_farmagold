import Image from "next/image";
interface QuienesSomosProps {
  titulo: string;
  texto: string;
  imagen: string;
}
export default function QuienesSomos({ titulo, texto, imagen }: QuienesSomosProps) {
  return (
    <section className="container w-full h-auto py-80 flex md:flex-row flex-col justify-evenly items-stretch">
      <div className="md:w-[50%] w-full flex items-center ">
        <div>
          <h2 className="mb-40">{titulo}</h2>
          <p>
            {texto}
          </p>
        </div>
      </div>
      <div className="flex justify-center items-center">
        <Image
          src={imagen}
          alt="Imagen Quienes Somos"
          width={500}
          height={300}
          className="h-300 w-500 object-cover"
          priority={true}
        />
      </div>
    </section>
  );
}
