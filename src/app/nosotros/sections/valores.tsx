import Image from "next/image";
interface ValoresProps {
  titulo: string;
  subtitulo: string;
  lista: { img: string; txt: string }[];
}
export default function Valores({ titulo, subtitulo, lista }: ValoresProps) {
  // console.log(lista);
  return (
    <section className="cantainer py-80 flex flex-col justify-center items-center bg-white2">
      <h2 className="mb-20">{titulo}</h2>
      <p className="text-18 mb-20">{subtitulo}</p>
      <div className="flex md:flex-row flex-col gap-40">
        {lista.map((item, index) => (
          <figure key={index} >
            <Image
              src={item.img}
              alt={`${item.txt} Image`}
              width={600}
              height={100}
              className="w-full h-100 mb-20 object-contain"
            />
            <figcaption className="text-18 text-center">
              {item.txt}
            </figcaption>
          </figure>
        ))}

      </div>
    </section>
  );
}
