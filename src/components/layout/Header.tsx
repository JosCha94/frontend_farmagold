import React from "react";
import Link from "next/link";
import Image from "next/image";
const Header = () => {
  return (
    <header className="w-screen">
      <div className="container fixed top-0 left-0 w-full z-50 h-90 flex justify-between items-center font-700 bg-white shadow-md">
        <Link href="/" className="logo">
          <Image
            src="/fg_logo.png"
            alt="Farmagold Logo"
            width={150}
            height={50}
            className="h-70 w-auto"
          />
        </Link>
        <div className="flex gap-20 [&_a]:text-black [&_a]:text-20 [&_a]:font-500">
          <Link href="/">Home</Link>
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/proveedores">Proveedores</Link>
          <Link href="/farmacovigilancia">Farmacovigilancia</Link>
          <Link href="/pedidos">Pedidos</Link>
          <Link href="/contacto">Contacto</Link>
          <Link href="/cuenta">Mi cuenta</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
