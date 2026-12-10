import { describe, expect, it } from "vitest";
import { cartCount, cartReducer, cartSubtotal } from "@/lib/cart-logic";

const prices = { "stain-remover": 299, "detergent-sheets": 699 };

describe("cart", () => {
  it("adds products and sums the subtotal in rupees", () => {
    let s = cartReducer({}, { type: "add", id: "stain-remover", qty: 2 });
    s = cartReducer(s, { type: "add", id: "detergent-sheets", qty: 1 });
    expect(cartCount(s)).toBe(3);
    expect(cartSubtotal(s, prices)).toBe(2 * 299 + 699);
  });
  it("removes a line when quantity drops to zero", () => {
    let s = cartReducer({}, { type: "add", id: "stain-remover", qty: 1 });
    s = cartReducer(s, { type: "set", id: "stain-remover", qty: 0 });
    expect(cartCount(s)).toBe(0);
    expect(cartSubtotal(s, prices)).toBe(0);
  });
});
