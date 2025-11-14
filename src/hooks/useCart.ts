import { useState, useEffect, useMemo } from "react";
import { db } from "../data/db";
import type {Guitar, CartItem} from "../types";

export const useCart = () => {
  const initialCart = () : CartItem[] => {
    const localStorageCart = localStorage.getItem("cart");
    return localStorageCart ? JSON.parse(localStorageCart) : [];
  };

  const [data] = useState(db);
  const [cart, setCart] = useState(initialCart);

  const max_item = 5;
  const min_item = 1;

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(item : Guitar) {
    const itemExist = cart.findIndex(guitar => guitar.id === item.id);
    if (itemExist >= 0) {
      //Existe en el carrito
      const updateCart = [...cart];
      updateCart[itemExist].quantity++;
      setCart(updateCart);
      // No existe en el carrito
    } else {
      const newItem : CartItem =  {...item, quantity : 1}
      setCart([...cart, newItem]);
    }
  }

  function removeFromCart(id : Guitar['id']) {
    setCart((prevCart) => prevCart.filter((guitar) => guitar.id !== id));
  }

  function increaseQuantity(id : Guitar['id']) {
    const updatedCart = cart.map((item) => {
      if (item.id === id && item.quantity < max_item) {
        return {
          ...item,
          quantity: item.quantity + 1,
        };
      }
      return item;
    });
    setCart(updatedCart);
  }

  function decreaseQuantity(id : Guitar['id']) {
    const disminuirCart = cart.map((item) => {
      if (item.id === id && item.quantity > min_item) {
        return {
          ...item,
          quantity: item.quantity - 1,
        };
      } else return item;
    });
    setCart(disminuirCart);
  }

  function clearCart() {
    setCart([]);
  }

  //State derivado
  const isEmpty = useMemo( () => cart.length === 0, [cart])
  const cartTotal =  useMemo(() => cart.reduce ((total, item) => total + (item.quantity * item.price), 0), [cart] )

  return {
    data,
    cart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    isEmpty,
    cartTotal
  };
};
