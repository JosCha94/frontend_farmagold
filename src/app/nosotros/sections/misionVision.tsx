import Image from "next/image";
interface MisionVisionProps {
  imagen: string;
  mision: string;
  vision: string;
}
export default function MisionVision({ imagen, mision, vision }: MisionVisionProps) {
  return (
    <section className="container py-80 flex justify-evenly">
      <div className="w-[50%] flex items-center">
        <div>
          <h2 className="my-20">Misión</h2>
          <p>
            {mision}
          </p>
          <h2 className="my-20">Visión</h2>
          <p>
            {vision}
          </p>
        </div>
      </div>
      <div className="flex justify-center items-center">
        <Image
          src={imagen}
          alt='Imagen de mision y vision'
          width={500}
          height={300}
          className="h-300 w-500 object-cover"
          priority={true}
        />
      </div>
    </section>
  );
}
