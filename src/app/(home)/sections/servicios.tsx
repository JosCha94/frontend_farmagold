import React from 'react'
interface ServiciosProps {
  titulo: string;
  lista: { img: string; txt: string }[];
}
export default function Servicios({ titulo, lista }: ServiciosProps) {
  return (
    <div className="container md:py-80 w-full">
      <h2 className="mb-40">{titulo}</h2>
      <div className="flex md:flex-row flex-col justify-evenly">
        {Array.isArray(lista) &&
          lista.map((item, index) => (
            <div key={index} className="flex flex-col justify-center items-center w-fit">
              <div
                className="w-200 h-200 bg-contain bg-no-repeat"
                style={{ backgroundImage: `url(${item.img})` }}
              ></div>
              <p className="text-27 font-500">{item.txt}</p>
            </div>
          ))}
      </div>
    </div>
  )
}


