'use client'
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import CrearCuenta from "./crear_cuenta";
import Swal from 'sweetalert2';
import { usePathname } from 'next/navigation';


interface Props {
  title: string;
}

// Función para leer cookies
const getCookie = (name: string) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift();
  return null;
};



export default function Login({ title }: Props) {
  const { loged, setLoged, setPedido } = useAuth();
  const [email, setEmail] = useState("joses2@example.com");
  const [password, setPassword] = useState("12345678");
  const [estadoCrear, setEstadoCrear] = useState(false)
  const [isComprarPage, setIsComprarPage] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const checkComprarInUrl = () => {
      if (pathname && pathname.includes('comprar')) {
        setIsComprarPage(true);
      } else {
        setIsComprarPage(false);
      }
    };

    checkComprarInUrl();
  }, [pathname]);

  const handleLogin = async () => {

    try {
      const res = await fetch("http://localhost:8000/api/user/login", {
        method: "POST",
        credentials: 'include',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: data.message || res.statusText,
          confirmButtonText: 'Aceptar'
        });
        console.log("Error en la solicitud:", data);
        return
      }

      const userCookie = getCookie('cookie_user');
      if (userCookie) {
        try {
          const userData = JSON.parse(decodeURIComponent(userCookie));
          setLoged({
            user: userData.user,
            email: userData.email,
            roles: userData.roles
          });
          const pedidoArray = userData.pedido ? JSON.parse(userData.pedido) : [];
          setPedido(pedidoArray);
          localStorage.setItem("pedido", JSON.stringify(pedidoArray));
        } catch (parseError) {
          console.error("Error parsing cookie:", parseError);
          // Fallback: usar los datos de la respuesta
          setLoged({
            user: data.user.name,
            email: data.user.email,
            roles: data.user.roles
          });
        }
      } else {
        // Fallback: usar los datos de la respuesta
        setLoged({
          user: data.user.name,
          email: data.user.email,
          roles: data.user.roles
        });
      }
      Swal.fire({
        icon: 'success',
        title: 'Éxito',
        text: 'Login exitoso',
        showConfirmButton: false,
        timer: 2000
      });
    } catch (error) {
      console.error('Error:', error);
      Swal.fire('Error', 'Hubo un error al hacer login, verifica tu email y contraseña', 'error');

    }
  };

  const handleLogout = async () => {
    const confirmLogout = await Swal.fire({
      title: '¿Estás seguro?',
      text: '¿Deseas cerrar sesión?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, cerrar sesión',
      cancelButtonText: 'Cancelar',
    });
    if (confirmLogout.isConfirmed) {
      try {

        const res = await fetch("http://localhost:8000/api/user/logout", {
          method: "POST",
          credentials: 'include',
          headers: {
            "Content-Type": "application/json",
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
        Swal.fire('Error', 'Hubo un error al hacer logout, intenta nuevamente', 'error');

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
              <h2 className="text-30 text-center">{title}</h2>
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
        !isComprarPage ? (
          <Button className="h-45 absolute z-20 top-100 left-20" onClick={handleLogout}>Cerrar sesión</Button>) : null
      )
      }
    </>
  );
};
