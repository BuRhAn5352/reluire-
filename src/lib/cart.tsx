import { createContext, useContext, useMemo, useReducer, useState, type ReactNode } from "react";
import { cartCount, cartReducer, cartSubtotal, type CartState } from "./cart-logic";
import { PRODUCTS, type ProductId } from "./products";

interface CartCtx {
  items: CartState;
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: ProductId, qty?: number) => void;
  setQty: (id: ProductId, qty: number) => void;
  remove: (id: ProductId) => void;
  clear: () => void;
}

const Ctx = createContext<CartCtx | null>(null);
const prices = { "stain-remover": PRODUCTS["stain-remover"].price, "detergent-sheets": PRODUCTS["detergent-sheets"].price };

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, {});
  const [open, setOpen] = useState(false);
  const value = useMemo<CartCtx>(
    () => ({
      items,
      count: cartCount(items),
      subtotal: cartSubtotal(items, prices),
      open,
      setOpen,
      add: (id, qty = 1) => dispatch({ type: "add", id, qty }),
      setQty: (id, qty) => dispatch({ type: "set", id, qty }),
      remove: (id) => dispatch({ type: "remove", id }),
      clear: () => dispatch({ type: "clear" }),
    }),
    [items, open],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
