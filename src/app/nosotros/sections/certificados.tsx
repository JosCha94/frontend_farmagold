import Image from "next/image";
interface CertificadoProps {
  titulo: string;
  texto: string;
  lista: string[];
}
export default function Certificados({ titulo, texto, lista }: CertificadoProps) {
  return (
    <div className="container w-full py-80">
      <h2 className="mb-40">{titulo}</h2>
      <p className="font-500 text-18">
        {texto}
      </p>
      <div className="flex md:flex-row flex-col justify-evenly gap-50 pt-50">
        {lista.map((item, index) => (
          <Image
            key={index}
            src={item}
            alt="Imagen Certificado"
            width={300}
            height={300}
            className="w-300 h-300 object-contin"
            priority={true}
          />
        ))}
      </div>
    </div>
  );
}
