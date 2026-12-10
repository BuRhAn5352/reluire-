import type { ProductId } from "./products";

export type CartState = Partial<Record<ProductId, number>>;

export type CartAction =
  | { type: "add"; id: ProductId; qty: number }
  | { type: "set"; id: ProductId; qty: number }
  | { type: "remove"; id: ProductId }
  | { type: "clear" };

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add": {
      const next = (state[action.id] ?? 0) + Math.max(1, Math.floor(action.qty));
      return { ...state, [action.id]: Math.min(next, 99) };
    }
    case "set": {
      const qty = Math.floor(action.qty);
      if (qty <= 0) {
        const copy = { ...state };
        delete copy[action.id];
        return copy;
      }
      return { ...state, [action.id]: Math.min(qty, 99) };
    }
    case "remove": {
      const copy = { ...state };
      delete copy[action.id];
      return copy;
    }
    case "clear":
      return {};
  }
}

export function cartCount(state: CartState): number {
  return Object.values(state).reduce<number>((a, b) => a + (b ?? 0), 0);
}

export function cartSubtotal(state: CartState, prices: Record<ProductId, number>): number {
  return (Object.keys(state) as ProductId[]).reduce((sum, id) => sum + (state[id] ?? 0) * prices[id], 0);
}
