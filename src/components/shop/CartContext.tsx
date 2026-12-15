'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface CartItem {
  productId: string;
  slug?: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string | null;
  thcPercentage?: number;
  category?: string;
}

export interface AddCartItemInput {
  productId: string;
  slug?: string;
  name: string;
  price: number;
  imageUrl?: string | null;
  thcPercentage?: number;
  category?: string;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
  isHydrated: boolean;
  addItem: (item: AddCartItemInput, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const CART_STORAGE_KEY = 'weeds_dk_cart_v1';
const CART_UPDATED_EVENT = 'weeds-cart-updated';
const MAX_QUANTITY = 99;

function clampQuantity(qty: number): number {
  if (!Number.isFinite(qty)) return 1;
  return Math.max(1, Math.min(MAX_QUANTITY, Math.floor(qty)));
}

function sanitizeItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const clean: CartItem[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const item = entry as Record<string, unknown>;
    const productId = typeof item.productId === 'string' ? item.productId.trim() : '';
    const name = typeof item.name === 'string' ? item.name.trim() : '';
    const price = typeof item.price === 'number' ? item.price : Number(item.price);
    const quantity = typeof item.quantity === 'number' ? item.quantity : Number(item.quantity);

    if (!productId || !name || !Number.isFinite(price) || price < 0) continue;

    clean.push({
      productId,
      slug: typeof item.slug === 'string' ? item.slug : undefined,
      name,
      price,
      quantity: clampQuantity(quantity),
      imageUrl: typeof item.imageUrl === 'string' ? item.imageUrl : null,
      thcPercentage:
        typeof item.thcPercentage === 'number' && Number.isFinite(item.thcPercentage)
          ? item.thcPercentage
          : undefined,
      category: typeof item.category === 'string' ? item.category : undefined,
    });
  }

  return clean;
}

export function readCartFromStorage(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    return sanitizeItems(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function writeCartToStorage(items: CartItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(CART_UPDATED_EVENT));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

function addCartItemInStorage(item: AddCartItemInput, quantity = 1): CartItem[] {
  const current = readCartFromStorage();
  const addQty = clampQuantity(quantity);
  const idx = current.findIndex((entry) => entry.productId === item.productId);

  const next =
    idx >= 0
      ? current.map((entry, i) =>
          i === idx
            ? {
                ...entry,
                slug: item.slug ?? entry.slug,
                name: item.name,
                price: item.price,
                imageUrl: item.imageUrl !== undefined ? item.imageUrl : entry.imageUrl,
                thcPercentage: item.thcPercentage ?? entry.thcPercentage,
                category: item.category ?? entry.category,
                quantity: clampQuantity(entry.quantity + addQty),
              }
            : entry
        )
      : [...current, { ...item, quantity: addQty }];

  writeCartToStorage(next);
  return next;
}

function updateCartQuantityInStorage(productId: string, quantity: number): CartItem[] {
  const current = readCartFromStorage();
  const next =
    quantity <= 0
      ? current.filter((entry) => entry.productId !== productId)
      : current.map((entry) =>
          entry.productId === productId ? { ...entry, quantity: clampQuantity(quantity) } : entry
        );

  writeCartToStorage(next);
  return next;
}

function removeCartItemInStorage(productId: string): CartItem[] {
  const next = readCartFromStorage().filter((entry) => entry.productId !== productId);
  writeCartToStorage(next);
  return next;
}

function clearCartInStorage(): CartItem[] {
  writeCartToStorage([]);
  return [];
}

const CartContext = createContext<CartContextValue | null>(null);

function useLocalCartStore(): CartContextValue {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const syncFromStorage = () => {
      setItems(readCartFromStorage());
      setIsHydrated(true);
    };

    syncFromStorage();

    const handleStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === CART_STORAGE_KEY) {
        syncFromStorage();
      }
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(CART_UPDATED_EVENT, syncFromStorage);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(CART_UPDATED_EVENT, syncFromStorage);
    };
  }, []);

  const addItem = useCallback((item: AddCartItemInput, quantity = 1) => {
    setItems(addCartItemInStorage(item, quantity));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setItems(updateCartQuantityInStorage(productId, quantity));
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems(removeCartItemInStorage(productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems(clearCartInStorage());
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalAmount = useMemo(
    () =>
      Math.round(items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100) / 100,
    [items]
  );

  return {
    items,
    totalItems,
    totalAmount,
    isHydrated,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const store = useLocalCartStore();
  return <CartContext.Provider value={store}>{children}</CartContext.Provider>;
}

/**
 * Returns the shared cart state. Works both inside <CartProvider> and in standalone
 * client components (such as product cards outside the provider) via localStorage sync.
 */
export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  const standalone = useLocalCartStore();
  return context ?? standalone;
}

/**
 * Clears the client cart once when mounted (used on /checkout/success).
 */
export function ClearCartOnMount() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return null;
}
