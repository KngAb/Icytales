import { createContext,useContext, useState, useEffect, type ReactNode} from "react";

import type { Product, Popular } from "../types/product";
import { CartItem } from "../types/cart";

interface CartContextType{
    cartItems: CartItem[];
    addToCart: (item: Product | Popular)=>void;
    removeFromCart: (id: number)=>void;
    updateQuantity: (id: number, quantity: number) => void;
    clearCart: () => void;
    cartCount: number;
    subtotal: number;
}

const CartContext = createContext<CartContextType |  undefined>(undefined);

interface CartProviderProps {
    children: ReactNode;
}

export const CartProvider = ({children}: CartProviderProps)=>{
    const [cartItems, setCartItems]= useState<CartItem[]>(()=>{
        const savedCart = localStorage.getItem("icytales-cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    //Save cart when there's a change
    useEffect(()=>{
        localStorage.setItem("icytales-cart", JSON.stringify(cartItems));
    }, [cartItems]);

    //Add product to cart
    const addToCart = (item: Product | Popular)=>{
        setCartItems((previousItems)=>{
            const existingItem = previousItems.find((cartItem)=> cartItem.id === item.id
        );
        if (existingItem) {
        return previousItems.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
        }
        const newItem: CartItem ={
             id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        rating: item.rating,
        quantity: 1,
        };

        
        return [...previousItems, newItem];

      });
    };
    //Remove from cart
     const removeFromCart = (id: number) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  };

  // Update product quantity
  const updateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) return;

    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };
    const clearCart = () => {
    setCartItems([]);
  };
  // Total number of individual items
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );
  console.log("Current cart items:", cartItems);
console.log("Current cart count:", cartCount);

  // Total price
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook for accessing the cart
export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
};