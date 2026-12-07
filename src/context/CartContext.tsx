import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from 'sonner';
import { isCatalogItemVisible } from '@/data/catalog';
import { getProductById, Product } from '@/lib/products';
import { shouldMeasureAddToCart, toSingleCartLine } from '@/lib/cartItems';
import { trackAddToCart } from '@/lib/ga4';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  increment: (productId: string) => void;
  decrement: (productId: string) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number; // em centavos
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'maju-santos-cart';

// Função para carregar carrinho do localStorage
function loadCartFromStorage(): CartItem[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Validar estrutura básica
      if (Array.isArray(parsed)) {
        const refreshed = parsed
          .map((item) => {
            if (!item?.product?.id) return item;
            const freshProduct = getProductById(item.product.id);
            return {
              product: freshProduct ?? item.product,
              quantity: 1,
            };
          })
          .filter(
            (item) =>
              item?.product?.productId && isCatalogItemVisible(item.product.productId),
          );
        const { lines, collapsed } = toSingleCartLine(refreshed);
        if (collapsed) {
          try {
            sessionStorage.setItem('maju-cart-collapsed', '1');
          } catch {
            // aviso opcional
          }
        }
        return lines;
      }
    }
  } catch (error) {
    console.error('Erro ao carregar carrinho do localStorage:', error);
  }
  return [];
}

// Função para salvar carrinho no localStorage
function saveCartToStorage(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Erro ao salvar carrinho no localStorage:', error);
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  // Estado inicial vazio no servidor e no cliente, para a hidratação bater.
  // O carrinho salvo entra no efeito seguinte, e só então volta a ser persistido.
  const [items, setItems] = useState<CartItem[]>([]);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    setItems(loadCartFromStorage());
    setStorageReady(true);
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    saveCartToStorage(items);
  }, [items, storageReady]);

  const addItem = (product: Product) => {
    if (!isCatalogItemVisible(product.productId)) return;
    const measure = shouldMeasureAddToCart(
      items.map((item) => item.product.id),
      product.id,
    );
    setItems((prevItems) => {
      const alreadyInCart = prevItems.some((item) => item.product.id === product.id);
      if (alreadyInCart && prevItems.length === 1) return prevItems;
      const replaced = prevItems.some((item) => item.product.id !== product.id);
      if (replaced) {
        toast('O carrinho leva um programa por compra. Substituí pelo que você escolheu agora.');
      }
      return [{ product, quantity: 1 }];
    });
    if (!measure) return;
    trackAddToCart({
      itemId: product.productId,
      itemName: product.title,
      priceCents: product.price,
      quantity: 1,
    });
  };

  const removeItem = (productId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
  };

  const increment = (_productId: string) => {
    // Programas digitais: no máximo 1 unidade por produto no carrinho.
  };

  const decrement = (productId: string) => {
    setItems((prevItems) =>
      prevItems
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity - 1) }
            : item
        )
        .filter((item) => item.quantity > 0) // Remove itens com quantidade 0
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalItems = (): number => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = (): number => {
    return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        increment,
        decrement,
        clearCart,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart deve ser usado dentro de um CartProvider');
  }
  return context;
}
