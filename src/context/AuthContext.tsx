'use client'
import React, { createContext, useContext, useEffect, useState } from "react";

interface User {
  user: string;
  email: string;
  roles: number[];
}

interface Pedido {
  id: number;
  cantidad: number;
  subtotal: number;
  producto: string;
}

interface Producto {
  id: number | null;
  nombre: string | null;
}


interface AuthContextProps {
  loged: User | null;
  setLoged: React.Dispatch<React.SetStateAction<User | null>>;
  pedido: Pedido[];
  setPedido: React.Dispatch<React.SetStateAction<Pedido[]>>;
  categoriaId: number | null;
  setCategoriaId: React.Dispatch<React.SetStateAction<number | null>>;
  productoId: Producto;
  setProductoId: React.Dispatch<React.SetStateAction<Producto>>;
  cantidades: { [key: number]: { cantidad: number } };
  setCantidades: React.Dispatch<React.SetStateAction<{ [key: number]: { cantidad: number } }>>;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

// Función para leer cookies
const getCookie = (name: string) => {
  if (typeof document === 'undefined') return null; // Para SSR
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift();
  return null;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loged, setLoged] = useState<User | null>(null);
  const [pedido, setPedido] = useState<Pedido[]>([]);
  const [categoriaId, setCategoriaId] = useState<number | null>(
    null
  );
  const [productoId, setProductoId] = useState<Producto>({
    id: null,
    nombre: null,
  });
  const [cantidades, setCantidades] = useState<{ [key: number]: { cantidad: number } }>({});


  useEffect(() => {
    const loadUserFromCookie = () => {
      try {
        // Leer la cookie del usuario
        const userCookie = getCookie('cookie_user');

        if (userCookie) {
          const userData = JSON.parse(decodeURIComponent(userCookie));
          setLoged({
            user: userData.user,
            email: userData.email,
            roles: userData.roles
          });
          // const pedidoArray = userData.pedido ? JSON.parse(userData.pedido) : [];
          // setPedido(pedidoArray);
          // Primero intentar cargar desde localStorage   
          const localPedido = localStorage.getItem('pedido');
          if (localPedido) {
            try {
              const pedidoFromLocal = JSON.parse(localPedido);
              setPedido(pedidoFromLocal);
              // console.log('Pedido cargado desde localStorage:', pedidoFromLocal);
            } catch (localError) {
              console.error('Error al parsear pedido de localStorage:', localError);
              // Si falla localStorage, usar el de la cookie como fallback
              const pedidoArray = userData.pedido ? JSON.parse(userData.pedido) : [];
              setPedido(pedidoArray);
              localStorage.setItem("pedido", JSON.stringify(pedidoArray));
            }
          } else {
            // Si no hay localStorage, usar el de la cookie
            const pedidoArray = userData.pedido ? JSON.parse(userData.pedido) : [];
            setPedido(pedidoArray);
            localStorage.setItem("pedido", JSON.stringify(pedidoArray));
          }


        } else {
          console.log('No se encontró cookie de usuario');
        }
      } catch (error) {
        console.error('Error al parsear cookie de usuario:', error);
      }
    };

    loadUserFromCookie();
  }, []);

  return (
    <AuthContext.Provider value={{ loged, setLoged, pedido, setPedido, categoriaId, setCategoriaId, productoId, setProductoId, cantidades, setCantidades }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook para usar el contexto
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
};