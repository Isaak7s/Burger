/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, useMemo } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartProduct, setCartProduct] = useState([]);

  const updateLocalStorage = (products) => {
    localStorage.setItem('devburger: cartInfo', JSON.stringify(products));
  };

  const addProductinCart = (product) => {
    const cartIndex = cartProduct.findIndex((prd) => prd.id === product.id);

    if (cartIndex >= 0) {
      // Produto já existe: só incrementa a quantidade, sem mutar o array original
      const newProductsInCart = cartProduct.map((prd, index) =>
        index === cartIndex ? { ...prd, quantity: prd.quantity + 1 } : prd
      );

      setCartProduct(newProductsInCart);
      updateLocalStorage(newProductsInCart);
    } else {
      // Produto novo: entra com quantity 1 e nunca altera o objeto original
      // Gera ID único para cada item no carrinho (caso o produto não tenha ID único)
      // Usa crypto.randomUUID se disponível, senão fallback para timestamp + random
      const uniqueId =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now() + '-' + Math.random().toString(36).substr(2, 9);

      const newProductsInCart = [
        ...cartProduct,
        { ...product, id: uniqueId, quantity: 1 },
      ];

      setCartProduct(newProductsInCart);
      updateLocalStorage(newProductsInCart);
    }
  };

  const clearCart = () => {
    setCartProduct([]);
    updateLocalStorage([]);
  };

  const deleteProductinCart = (productId) => {
    const newCart = cartProduct.filter((prd) => prd.id !== productId);

    setCartProduct(newCart);
    updateLocalStorage(newCart);
  };

  const increaseProductinCart = (productId) => {
    const newCart = cartProduct.map((prd) =>
      prd.id === productId ? { ...prd, quantity: prd.quantity + 1 } : prd
    );

    setCartProduct(newCart);
    updateLocalStorage(newCart);
  };

  const decreaseProductinCart = (productId) => {
    const cartIndex = cartProduct.findIndex((prd) => prd.id === productId);

    // Produto não existe no carrinho: não faz nada
    if (cartIndex < 0) return;

    // Quantidade 1: remove o item do carrinho
    if (cartProduct[cartIndex].quantity <= 1) {
      deleteProductinCart(productId);
      return;
    }

    const newCart = cartProduct.map((prd) =>
      prd.id === productId ? { ...prd, quantity: prd.quantity - 1 } : prd
    );

    setCartProduct(newCart);
    updateLocalStorage(newCart);
  };

  // Carrega o carrinho salvo no navegador
  useEffect(() => {
    const clientCartData = localStorage.getItem('devburger: cartInfo');

    if (clientCartData) {
      setCartProduct(JSON.parse(clientCartData));
    }
  }, []);

  const memoizedValue = useMemo(
    () => ({
      cartProduct,
      addProductinCart,
      clearCart,
      deleteProductinCart,
      increaseProductinCart,
      decreaseProductinCart,
      updateLocalStorage,
    }),

    [cartProduct]
  );

  return (
    <CartContext.Provider value={memoizedValue}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart precisa ser usado dentro de um CartProvider');
  }
  return context;
};
