/* eslint-disable @typescript-eslint/no-unused-vars */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// export function agregarAlPedido(
//   id: number,
//   cantidades: { [key: number]: { cantidad: number } },
//   subtotales: { [key: number]: { subtotal: number } },
//   setPedido: React.Dispatch<
//     React.SetStateAction<{ id: number; cantidad: number; subtotal: number }[]>
//   >,
//   stock?: number
// ) {
//   const cantidad = cantidades[id]?.cantidad || 1; // Usa 1 si no hay cantidad ingresada
//   if (stock) {
//     if (cantidad < 1 || cantidad > stock) {
//       alert("Cantidad inválida. Verifica el stock disponible.");
//       return;
//     }
//   }
//   const subtotal = subtotales[id]?.subtotal || 0;
//   setPedido((prev) => {
//     // Verifica si el producto ya está en el pedido
//     const existe = prev.find((item) => item.id === id);
//     if (existe) {
//       return prev.map((item) =>
//         item.id === id ? { ...item, cantidad, subtotal } : item
//       );
//     }
//     return [...prev, { id, cantidad, subtotal }];
//   });
// }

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
  setPedido((prev) => prev.filter((item) => item.id !== id));
  setCantidades((prev) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { [id]: _, ...rest } = prev; // Elimina la cantidad del producto específico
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
    // Verifica si el producto ya está en el pedido
    const existe = prev.find((item) => item.id === id);
    if (existe) {
      return prev.map((item) =>
        item.id === id ? { ...item, cantidad, subtotal, producto } : item
      );
    }
    return [...prev, { id, cantidad, subtotal, producto: "" }];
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
) {
  setCantidades((prev) => ({
    ...prev,
    [id]: { cantidad }, // Actualiza la cantidad del producto específico
  }));
  agregarAlPedido(id, cantidad, cantidad * precio, producto, setPedido);
}
