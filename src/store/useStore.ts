"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Product, ProductVariant } from "@/types/commerce";

interface HushStoreState {
  cart: CartItem[];
  wishlist: string[]; // product IDs
  isCartOpen: boolean;
  isSearchOpen: boolean;
  hasPreloaderFinished: boolean;
  toastMessage: string | null;

  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  setPreloaderFinished: (finished: boolean) => void;
  clearToast: () => void;

  addToCart: (product: Product, variant?: ProductVariant, quantity?: number) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string, productName?: string) => void;
  isWishlisted: (productId: string) => boolean;
}

export const useHushStore = create<HushStoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      isCartOpen: false,
      isSearchOpen: false,
      hasPreloaderFinished: false,
      toastMessage: null,

      openCart: () => set({ isCartOpen: true, isSearchOpen: false }),
      closeCart: () => set({ isCartOpen: false }),
      toggleCart: () => set((s) => ({ isCartOpen: !s.isCartOpen, isSearchOpen: false })),
      openSearch: () => set({ isSearchOpen: true, isCartOpen: false }),
      closeSearch: () => set({ isSearchOpen: false }),
      setPreloaderFinished: (finished) => set({ hasPreloaderFinished: finished }),
      clearToast: () => set({ toastMessage: null }),

      addToCart: (product, variant, quantity = 1) => {
        const chosenVariant = variant ?? product.variants[0];
        const key = `${product.id}:${chosenVariant.id}`;
        const existing = get().cart.find((item) => item.key === key);

        if (existing) {
          set((state) => ({
            cart: state.cart.map((item) =>
              item.key === key
                ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
                : item
            ),
            isCartOpen: true,
            toastMessage: `Added ${product.name} to your bag`,
          }));
        } else {
          const newItem: CartItem = {
            key,
            productId: product.id,
            handle: product.handle,
            name: product.name,
            colorName: chosenVariant.colorName,
            colorHex: chosenVariant.colorHex,
            variantTitle: chosenVariant.title,
            sku: chosenVariant.sku,
            price: chosenVariant.price,
            image: product.images.front,
            quantity: Math.max(1, Math.min(20, quantity)),
          };
          set((state) => ({
            cart: [...state.cart, newItem],
            isCartOpen: true,
            toastMessage: `Added ${product.name} to your bag`,
          }));
        }
      },

      removeFromCart: (key) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.key !== key),
        })),

      updateQuantity: (key, quantity) => {
        if (quantity <= 0) {
          set((state) => ({
            cart: state.cart.filter((item) => item.key !== key),
          }));
          return;
        }
        set((state) => ({
          cart: state.cart.map((item) =>
            item.key === key ? { ...item, quantity: Math.min(20, quantity) } : item
          ),
        }));
      },

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (productId, productName) => {
        const exists = get().wishlist.includes(productId);
        set((state) => ({
          wishlist: exists
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
          toastMessage: exists
            ? productName
              ? `Removed ${productName} from wishlist`
              : "Removed from wishlist"
            : productName
              ? `Saved ${productName} to wishlist`
              : "Saved to wishlist",
        }));
      },

      isWishlisted: (productId) => get().wishlist.includes(productId),
    }),
    {
      name: "hush-atelier-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
      }),
    }
  )
);

export function selectCartCount(state: HushStoreState): number {
  return state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function selectCartSubtotal(state: HushStoreState): number {
  return state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
