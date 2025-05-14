'use client'
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import CrearCuenta from "./crear_cuenta";



export default function Login() {
  const { loged, setLoged } = useAuth();
  const [email, setEmail] = useState("joses2@example.com");
  const [password, setPassword] = useState("12345678");
  const [estadoCrear, setEstadoCrear] = useState(false)


  const handleLogin = async () => {

    try {
      const res = await fetch("http://127.0.0.1:8000/api/login_client", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errorData = await res.json(); // <-- leer detalle del error
        console.error('Error del servidor:', errorData);
        throw new Error(errorData.message || res.statusText);
      }

      const data = await res.json();
      setLoged({ user: data.user, token: data.token });
      // console.log("Inicio de sesión exitoso:", data);
    } catch (error) {
      console.error('Error:', error);
      alert('Hubo un error al hacer login, verifica tu email y contraseña');
    }
  };

  const handleLogout = async () => {
    const confirmLogout = window.confirm("¿Estás seguro de que deseas cerrar sesión?");
    if (confirmLogout) {
      try {

        const res = await fetch("http://127.0.0.1:8000/api/logout_user", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${loged?.token}`,
          },
        });

        if (!res.ok) {
          const errorData = await res.json(); // <-- leer detalle del error
          console.error('Error del servidor:', errorData);
          throw new Error(errorData.message || res.statusText);
        }

        const data = await res.json();
        console.log(data);
        setLoged(null);
      } catch (error) {
        console.error('Error:', error);
        alert('Hubo un error al hacer logout, intenta nuevamente');
      }
    }
  };

  return (
    <>
      {loged == null ? (
        <section className="pt-120 w-full h-screen flex items-center justify-center ">
          <h1 className="hidden">Pedidos</h1>
          {estadoCrear == false ? (
            <div className="mx-auto w-300 flex flex-col gap-15">
              <h2 className="text-30 text-center">Inicia sesión para continuar</h2>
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
              <Button className="h-45" onClick={handleLogin}>Iniciar sesión</Button>
              <Button variant={'link'} className="mt-20 flex items-center gap-5 hover:no-underline py-5 px-10 " onClick={() => setEstadoCrear(true)} >Crear cuenta  <span className="text-xl">{'→'}</span>
              </Button>
            </div>
          ) : (

            <CrearCuenta setEstadoCrear={setEstadoCrear} />

          )}
        </section>

      ) : (

        <Button className="h-45 absolute top-120 left-30" onClick={handleLogout}>Cerrar sesión</Button>
      )
      }
    </>
  );
};
