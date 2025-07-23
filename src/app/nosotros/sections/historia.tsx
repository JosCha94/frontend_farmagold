import Image from "next/image";
interface HistoriaProps {
  imagen: string;
  titulo: string;
  lista: string[];
}

export default function Historia({ imagen, titulo, lista }: HistoriaProps) {
  // console.log(lista);
  return (
    <section className="container py-80 flex md:flex-row flex-col-reverse justify-evenly items-stretch bg-white2">
      <div className="md:w-[50%] w-full flex items-center justify-center">
        <Image
          src={imagen}
          alt="Imagen de historia"
          width={500}
          height={300}
          className="h-300 w-500 object-cover"
          priority={true}
        />
      </div>
      <div className="md:w-[50%] w-full flex items-center">
        <div>
          <h2 className="mb-40">{titulo}</h2>
          <ul className="[&_li]:text-17">
            {lista.map((item, index) => (
              <li key={index} className="mb-10 text-17 text-black">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
