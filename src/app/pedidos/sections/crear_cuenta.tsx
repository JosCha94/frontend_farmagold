'use client'
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Props {
  setEstadoCrear: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function CrearCuenta({ setEstadoCrear }: Props) {
  const [name, setName] = useState("joses2@example.com");
  const [email, setEmail] = useState("joses2@example.com");
  const [password, setPassword] = useState("12345678");
  const [ruc, setRuc] = useState("20538247490");
  const [comercial, setComercial] = useState("");
  const [razon, setRazon] = useState("");
  const [direccion, setDireccion] = useState("");
  const [condicion, setCondicion] = useState("")
  const token = '5b49cc5675ba840b3c940d2bfbf67bbce3e064dbfc9677a5303815017fa4d660';

  const obtenerDatosRuc = async () => {
    try {
      const res = await fetch("https://apiperu.dev/api/ruc", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ ruc }),
      });

      if (!res.ok) {
        const errorData = await res.json(); // <-- leer detalle del error
        console.error('Error del servidor:', errorData);
        throw new Error(errorData.message || res.statusText);
      }

      const datos = await res.json();
      setComercial(datos.data.nombre_o_razon_social);
      setRazon(datos.data.nombre_o_razon_social);
      setDireccion(datos.data.direccion_completa);
      setCondicion(datos.data.condicion);
      // console.log("Exito:", datos.data);
    } catch (error) {
      console.error('Error:', error);
      alert('Hubo un error ');
    }
  }

  const crearCuenta = async () => {
    try {
      const res = await fetch("http://")

    } catch { }
  }

  return (
    <div className="mx-auto w-300 flex flex-col gap-15">
      <h2 className="text-30 text-center">Crear una cuenta</h2>

      <Input
        type="text"
        placeholder="Nombre"
        className="h-45"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        type="email"
        placeholder="Email"
        className="h-45"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        type="password"
        placeholder="Password"
        className="h-45"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Input
        type="text"
        placeholder="Ruc"
        className="h-45"
        value={ruc}
        onChange={(e) => setRuc(e.target.value)}
      />
      <Input
        type="text"
        placeholder="Nombre comercial"
        className="h-45"
        value={comercial || ""}
        disabled
      />
      <Input
        type="text"
        placeholder="Razon social"
        className="h-45"
        value={razon || ""}
        disabled
      />
      <Input
        type="text"
        placeholder="Dirección"
        className="h-45"
        value={direccion || ""}
        disabled
      />
      <Button className="h-45"
        onClick={condicion == 'HABIDO' ? () => crearCuenta : obtenerDatosRuc}>
        {condicion == 'HABIDO' ? 'Crear Cuenta' : 'Validar RUC'}</Button>
      <Button variant={'link'} className="mt-20" onClick={() => setEstadoCrear(false)} >Iniciar Sessión</Button>
    </div>
  )
};

