'use client'
import React, { createContext, useContext, useState } from "react";

interface User {
  user: string;
  token: string;
}

interface Pedido {
  id: number;
  cantidad: number;
  subtotal: number;
}

interface AuthContextProps {
  loged: User | null;
  setLoged: React.Dispatch<React.SetStateAction<User | null>>;
  pedido: Pedido[];
  setPedido: React.Dispatch<React.SetStateAction<Pedido[]>>;
  categoriaId: number | null;
  setCategoriaId: React.Dispatch<React.SetStateAction<number | null>>;
  productoId: number | null;
  setProductoId: React.Dispatch<React.SetStateAction<number | null>>;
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
  const [productoId, setProductoId] = useState<number | null>(
    null
  );
  const [cantidades, setCantidades] = useState<{ [key: number]: { cantidad: number } }>({});
  // () => {
  //   // Intentar recuperar del sessionStorage
  //   const savedPedido = sessionStorage.getItem("pedido");
  //   return savedPedido ? JSON.parse(savedPedido) : [];
  // }
  // );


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