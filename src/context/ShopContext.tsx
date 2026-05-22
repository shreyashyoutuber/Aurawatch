import React, { createContext, useState, useEffect, useContext } from 'react';
import { products } from '../data/products';
import type { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface OrderInfo {
  name: string;
  email: string;
  address: string;
  city: string;
  zip: string;
  cardName: string;
  cardNumber: string;
}

interface ShopContextType {
  productsList: Product[];
  cart: CartItem[];
  wishlist: Product[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  
  // Coupon/Promo State
  promoCode: string;
  discountPercentage: number;
  promoError: string;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
  
  // Search and Filter State
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategories: string[];
  setSelectedCategories: React.Dispatch<React.SetStateAction<string[]>>;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  minRating: number;
  setMinRating: (rating: number) => void;
  inStockOnly: boolean;
  setInStockOnly: (val: boolean) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  resetFilters: () => void;
  
  // Checkout State
  checkoutStep: 'shipping' | 'payment' | 'confirmation' | null;
  setCheckoutStep: (step: 'shipping' | 'payment' | 'confirmation' | null) => void;
  orderInfo: OrderInfo;
  setOrderInfo: (info: OrderInfo) => void;
  lastOrderNumber: string;
  submitCheckout: (info: OrderInfo) => void;
  
  // Calculations
  cartSubtotal: number;
  cartDiscount: number;
  cartTax: number;
  cartShipping: number;
  cartTotal: number;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial cart/wishlist from localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('aura_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const savedWish = localStorage.getItem('aura_wishlist');
    return savedWish ? JSON.parse(savedWish) : [];
  });

  const [isCartOpen, setCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [promoError, setPromoError] = useState('');
  
  // Filtering & Sorting State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [minRating, setMinRating] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('featured');

  // Checkout State
  const [checkoutStep, setCheckoutStep] = useState<'shipping' | 'payment' | 'confirmation' | null>(null);
  const [lastOrderNumber, setLastOrderNumber] = useState('');
  const [orderInfo, setOrderInfo] = useState<OrderInfo>({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardName: '',
    cardNumber: ''
  });

  // Sync with Local Storage
  useEffect(() => {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aura_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Cart operations
  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        // Enforce stock limit
        const newQty = Math.min(existing.quantity + quantity, product.stock);
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: newQty } : item
        );
      }
      return [...prev, { product, quantity: Math.min(quantity, product.stock) }];
    });
    setCartOpen(true); // Auto-open cart drawer on item addition
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQty = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode('');
    setDiscountPercentage(0);
  };

  // Wishlist operations
  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const isAlready = prev.find((item) => item.id === product.id);
      if (isAlready) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  // Promo Code Validation
  const applyPromo = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'AURA10') {
      setPromoCode(cleanCode);
      setDiscountPercentage(10);
      setPromoError('');
      return true;
    } else if (cleanCode === 'WELCOME20') {
      setPromoCode(cleanCode);
      setDiscountPercentage(20);
      setPromoError('');
      return true;
    } else if (cleanCode === 'FREEGOLD') {
      setPromoCode(cleanCode);
      setDiscountPercentage(15);
      setPromoError('');
      return true;
    } else {
      setPromoError('Invalid promo code');
      return false;
    }
  };

  const removePromo = () => {
    setPromoCode('');
    setDiscountPercentage(0);
    setPromoError('');
  };

  // Reset Filters
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setPriceRange([0, 500]);
    setMinRating(0);
    setInStockOnly(false);
    setSortBy('featured');
  };

  // Checkout Execution
  const submitCheckout = (info: OrderInfo) => {
    setOrderInfo(info);
    const orderNo = 'AU-' + Math.floor(100000 + Math.random() * 900000);
    setLastOrderNumber(orderNo);
    setCheckoutStep('confirmation');
  };

  // Pricing calculations
  const cartSubtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
  
  const cartDiscount = (cartSubtotal * discountPercentage) / 100;
  
  const cartShipping = cartSubtotal > 150 || cartSubtotal === 0 ? 0 : 15; // Free shipping over $150
  
  const cartTax = (cartSubtotal - cartDiscount) * 0.08; // 8% sales tax
  
  const cartTotal = cartSubtotal - cartDiscount + cartShipping + cartTax;

  return (
    <ShopContext.Provider
      value={{
        productsList: products,
        cart,
        wishlist,
        isCartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        toggleWishlist,
        isInWishlist,
        
        promoCode,
        discountPercentage,
        promoError,
        applyPromo,
        removePromo,
        
        searchQuery,
        setSearchQuery,
        selectedCategories,
        setSelectedCategories,
        priceRange,
        setPriceRange,
        minRating,
        setMinRating,
        inStockOnly,
        setInStockOnly,
        sortBy,
        setSortBy,
        resetFilters,
        
        checkoutStep,
        setCheckoutStep,
        orderInfo,
        setOrderInfo,
        lastOrderNumber,
        submitCheckout,
        
        cartSubtotal,
        cartDiscount,
        cartTax,
        cartShipping,
        cartTotal,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
