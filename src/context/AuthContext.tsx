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

    const verifyAuth = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/user/ver', {
          method: 'GET',
          credentials: 'include',
          headers: {
            "Content-Type": "application/json",
          }
        });

        if (!res.ok) {
          // Usuario no autenticado o cookie no válida
          console.log('Usuario no autenticado');
          return;
        }

        const data = await res.json();
        setLoged({
          user: data[0].name + ' ' + data[0].last_name_p + ' ' + data[0].last_name_m,
          email: data[0].email,
          roles: data[0].roles
        });
      } catch (error) {
        console.error('Error al parsear JSON:', error);
      }
    }

    verifyAuth();

  }, [])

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