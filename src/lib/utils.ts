import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function borrarDePedido(
  id: number,
  setPedido: React.Dispatch<
    React.SetStateAction<
      { id: number; cantidad: number; subtotal: number; producto: string }[]
    >
  >,
  setCantidades: React.Dispatch<
    React.SetStateAction<{ [key: number]: { cantidad: number } }>
  >
) {

  setPedido((prev) => {
    const newPedido = prev.filter((item) => item.id !== id);
    // ✅ Guardar el estado actualizado
    localStorage.setItem("pedido", JSON.stringify(newPedido));
    return newPedido;
  });

  setCantidades((prev) => {
   // eslint-disable-next-line @typescript-eslint/no-unused-vars 
    const { [id]: _, ...rest } = prev;
    return rest;
  });
}

function agregarAlPedido(
  id: number,
  cantidad: number,
  subtotal: number,
  producto: string,
  setPedido: React.Dispatch<
    React.SetStateAction<
      { id: number; cantidad: number; subtotal: number; producto: string }[]
    >
  >
) {
  setPedido((prev) => {
    let newPedido;
    const existe = prev.find((item) => item.id === id);

    if (existe) {
      newPedido = prev.map((item) =>
        item.id === id ? { ...item, cantidad, subtotal, producto } : item
      );
    } else {
      newPedido = [...prev, { id, cantidad, subtotal, producto }];
    }

    // ✅ Guardar el estado actualizado
    localStorage.setItem("pedido", JSON.stringify(newPedido));
    return newPedido;
  });
}

export function handleCantidadChange(
  id: number,
  cantidad: number,
  setCantidades: React.Dispatch<
    React.SetStateAction<{
      [key: number]: { cantidad: number };
    }>
  >,
  precio: number,
  producto: string,
  setPedido: React.Dispatch<
    React.SetStateAction<
      { id: number; cantidad: number; subtotal: number; producto: string }[]
    >
  >
  // pedido: { id: number; cantidad: number; subtotal: number; producto: string }[]
) {
  setCantidades((prev) => ({
    ...prev,
    [id]: { cantidad }, // Actualiza la cantidad del producto específico
  }));
  agregarAlPedido(id, cantidad, cantidad * precio, producto, setPedido);
}
