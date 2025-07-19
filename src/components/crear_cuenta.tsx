'use client'
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';

interface Props {
  setEstadoCrear: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function CrearCuenta({ setEstadoCrear }: Props) {
  const [form, setForm] = useState({
    name: "",
    lastname_p: "",
    lastname_m: "",
    email: "joses3@example.com",
    password: "",
    dni: "",
    ruc: "",
    comercial: "",
    razon: "",
    direccion: "",
  });
  const [valid_dni, setValid_dni] = useState('');
  const [valid_ruc, setValid_ruc] = useState('');
  const [condicion, setCondicion] = useState("")

  // RUC --- 20538247490
  const obtenerDatosDni = async () => {
    try {
      const res = await fetch("https://apiperu.dev/api/dni", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.NEXT_PUBLIC_API_PERU ?? ""}`,
        },
        body: JSON.stringify({ dni: valid_dni }),

      });

      if (!res.ok) {
        const errorData = await res.json(); // <-- leer detalle del error
        console.error('Error del servidor:', errorData);
        throw new Error(errorData.message || res.statusText);
      }

      const datos = await res.json();
      setForm({
        ...form,
        dni: valid_dni,
        name: datos.data.nombres,
        lastname_p: datos.data.apellido_paterno,
        lastname_m: datos.data.apellido_materno,
      });
      // setCondicion(datos.data.condicion);
      // console.log("Exito:", datos.data);
    } catch (error) {
      console.error('Error:', error);
      Swal.fire('Error', 'Hubo un error al consultar el RUC', 'error');

    }
  }

  const obtenerDatosRuc = async () => {
    try {
      const res = await fetch("https://apiperu.dev/api/ruc", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.NEXT_PUBLIC_API_PERU ?? ""}`,
        },
        body: JSON.stringify({ ruc: valid_ruc }),

      });

      if (!res.ok) {
        const errorData = await res.json(); // <-- leer detalle del error
        console.error('Error del servidor:', errorData);
        throw new Error(errorData.message || res.statusText);
      }

      const datos = await res.json();
      setForm({
        ...form,
        ruc: valid_ruc,
        comercial: datos.data.nombre_o_razon_social,
        razon: datos.data.nombre_o_razon_social,
        direccion: datos.data.direccion_completa,
      });
      setCondicion(datos.data.condicion);
      // console.log("Exito:", datos.data);
    } catch (error) {
      console.error('Error:', error);
      Swal.fire('Error', 'Hubo un error al consultar el RUC', 'error');

    }
  }

  const crearCuenta = async () => {
    try {
      const body = {
        name: form.name,
        lastname_p: form.lastname_p,
        lastname_m: form.lastname_m,
        email: form.email,
        password: form.password,
        dni: form.dni,
        nombre_comercial: form.comercial,
        ruc: form.ruc,
        razon_social: form.razon,
        direccion: form.direccion,
      };
      const res = await fetch("http://localhost:8000/api/user/register_client", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const errorData = await res.json(); // <-- leer detalle del error
        console.error('Error del servidor:', errorData);
        throw new Error(errorData.message || res.statusText);
      }

      const datos = await res.json();
      Swal.fire({
        title: '¡Éxito!',
        text: datos.message,
        icon: 'success',
        showConfirmButton: false,
        timer: 4000,
      });
      setEstadoCrear(false)
    } catch (error) {
      console.error('Error:', error);
      let mensaje = 'Ocurrió un error inesperado';
      if (error instanceof Error) {
        if (error.message.toLowerCase().includes('email')) {
          mensaje = 'Ya existe un registro con ese email.';
        } else if (error.message.toLowerCase().includes('ruc')) {
          mensaje = 'Este Ruc ya está registrado, pongase en contacto con nosotros si es dueño de ese Ruc.';
        } else {
          mensaje = error.message;
        }
      }
      Swal.fire('Error', mensaje, 'error');
    }
  }

  return (


    <form onSubmit={(event) => {
      event.preventDefault();
    }}>
      <div className={`mx-auto  ${form.dni ? 'w-800 md:grid md:grid-cols-3 flex flex-col' : 'md:w-300 w-full flex flex-col'} gap-15`}>
        <h2 className="text-30 text-center md:col-span-3 col-span-1">Crear una cuenta</h2>

        {!form.dni && (
          <Input
            type="text"
            placeholder="DNI"
            className="h-45"
            minLength={8}
            maxLength={8}
            value={valid_dni}
            onChange={(e) => setValid_dni(e.target.value)}
            required
          />
        )}
        {form.dni && (
          <>
            <Input
              type="text"
              placeholder="Nombre"
              className="h-45"
              value={form.name}
              onChange={(e) => {
                const sanitizedValue = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
                setForm({ ...form, name: sanitizedValue });
              }}
              required
            />
            <Input
              type="text"
              placeholder="Apellido Paterno"
              className="h-45"
              value={form.lastname_p}
              onChange={(e) => {
                const sanitizedValue = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
                setForm({ ...form, lastname_p: sanitizedValue });
              }}
              required
            />
            <Input
              type="text"
              placeholder="Apellido Materno"
              className="h-45"
              value={form.lastname_m}
              onChange={(e) => {
                const sanitizedValue = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
                setForm({ ...form, lastname_m: sanitizedValue });
              }}
              required
            />
            <Input
              type="text"
              placeholder="Ruc"
              className="h-45"
              minLength={11}
              maxLength={11}
              value={valid_ruc}
              onChange={(e) => setValid_ruc(e.target.value)}
            />
            {form.ruc && (
              <>
                <Input
                  type="text"
                  placeholder="Nombre comercial"
                  className="h-45"
                  value={form.comercial}
                  disabled
                />
                <Input
                  type="text"
                  placeholder="Razon social"
                  className="h-45"
                  value={form.razon}
                  disabled
                />
                <Input
                  type="text"
                  placeholder="Dirección"
                  className="h-45"
                  value={form.direccion}
                  disabled
                />
                <Input
                  type="email"
                  placeholder="Email"
                  className="h-45"
                  pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
                <Input
                  type="password"
                  placeholder="Password"
                  className="h-45"
                  minLength={8}
                  maxLength={20}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
              </>
            )}
          </>
        )}
        <div className="flex justify-center items-center md:col-span-3 col-span-1">
          <Button className="h-45 w-full" variant={'black'}
            onClick={() => {
              if (condicion == 'HABIDO') {
                const camposCompletos = Object.values(form).every(valor => valor.trim() !== "");
                if (camposCompletos) crearCuenta();
              } else {
                if (valid_dni.trim() !== "") obtenerDatosDni();
                if (valid_ruc.trim() !== "") obtenerDatosRuc();
              }
            }}>
            {condicion == 'HABIDO' ? 'Crear Cuenta' : !form.dni ? 'Validar DNI' : 'Validar RUC'}</Button>
        </div>
        <div className="flex justify-center items-center md:col-span-3 col-span-1">
          <Button variant={'link'} className="mt-20" onClick={() => setEstadoCrear(false)} > <span className="text-xl">{'←'}</span>
            Iniciar Sessión</Button>
        </div>
      </div>
    </form >
  )
};

