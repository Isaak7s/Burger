/* eslint-disable react-refresh/only-export-components */
import { useContext, createContext, useEffect, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartProduct, setCartProduct] = useState();
  const addProductinCart = (product) => {
    const cartIndex = cartProduct.findIndex((prd) => prd.id === product.id);

    let newProductsInCart = [];

    if (cartIndex >= 0) {
      newProductsInCart = cartProduct;

      newProductsInCart[cartIndex].quantity =
        newProductsInCart[cartIndex].quantity + 1;
      setCartProduct(newProductsInCart);
    } else {
      product.quantity = 1;
      newProductsInCart = [...cartProduct, product];
      setCartProduct(newProductsInCart);
    }
  };
  useEffect(() => {
    console.log(cartProduct);
  }, [cartProduct]);

  const clearCart = () => {};

  const deleteProductinCart = (productId) => {
    const newCart = cartProduct.findIndex((prd) => prd.id === !productId);

    setCartProduct(newCart);
    updateLocalStorage(newCart);
  };

  const increaseProductinCart = (productId) => {
    const newCart = cartProduct.map((prd) => {
      return prd.id == productId ? { ...prd, quantity: prd.quantity + 1 } : prd;
    });

    setCartProduct(newCart);
    updateLocalStorage(newCart);
  };

  const decreaseProductinCart = (productId) => {
    const cartIndex = cartProduct.findIndex((prd) => prd.id === productId);

    if (cartProduct[cartIndex].quantity > 1) {
      const newCart = cartProduct.map((prd) => {
        return prd.id == productId
          ? { ...prd, quantity: prd.quantity - 1 }
          : prd;
      });
      setCartProduct(newCart);
      updateLocalStorage(newCart);
    } else {
      deleteProductinCart(productId);
    }
  };
  const updateLocalStorage = (products) => {
    localStorage.setItem('devburger: cartInfo', JSON.stringify(products));
  };
  useEffect(() => {
    const clientCartData = localStorage.getItem('devburger: cartInfo');

    if (clientCartData) {
      setCartProduct(JSON.parse(clientCartData));
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartProduct,
        addProductinCart,
        clearCart,
        deleteProductinCart,
        increaseProductinCart,
        decreaseProductinCart,
        updateLocalStorage,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCard = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCard precisa ser usado dentro de um CartProvider');
  }
  return context;
};
