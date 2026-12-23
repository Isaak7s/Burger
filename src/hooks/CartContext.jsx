/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
//* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, useMemo } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartProduct, setCartProduct] = useState([]);

  const updateLocalStorage = (products) => {
    localStorage.setItem('devburger: cartInfo', JSON.stringify(products));
  };

  const addProductinCart = (product) => {
    // Se o produto da API NÃO tem ID válido, cada clique gera um item novo no carrinho
    // Isso evita que produtos sem ID se acumulem em um único item com quantidade gigante

    // Gera ID único para este item do carrinho
    const uniqueId =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now() + '-' + Math.random().toString(36).substr(2, 9);

    // Adiciona o produto como novo item com quantity 1 e ID único gerado
    const newProductsInCart = [
      ...cartProduct,
      { ...product, id: uniqueId, quantity: 1 },
    ];

    setCartProduct(newProductsInCart);
    updateLocalStorage(newProductsInCart);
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
    } else {
      const newCart = cartProduct.map((prd) =>
        prd.id === productId ? { ...prd, quantity: prd.quantity - 1 } : prd
      );

      setCartProduct(newCart);
      updateLocalStorage(newCart);
    }
  };

  // Carrega o carrinho salvo no navegador
  useEffect(() => {
    const clientCartData = localStorage.getItem('devburger: cartInfo');

    if (clientCartData) {
      const parsed = JSON.parse(clientCartData);
      // Filtrar itens com quantity <= 0 ao carregar do localStorage
      const validCart = parsed.filter((prd) => prd.quantity > 0);
      setCartProduct(validCart);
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