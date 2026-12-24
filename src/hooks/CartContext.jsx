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

  // Gera um ID único para a LINHA do carrinho (usado em excluir/aumentar/diminuir).
  // Cada linha do carrinho tem o próprio id — mesmo para o mesmo produto —
  // então excluir uma linha nunca remove outras (mantém a correção do
  // bug em que itens sem id/igual apagavam o carrinho inteiro).
  const makeRowId = () =>
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : Date.now() + '-' + Math.random().toString(36).substr(2, 9);

  // Chave estável do PRODUTO (independe do id da linha do carrinho):
  // usa o id original da API quando ele existe, senão usa o nome do produto.
  // É essa chave que agrupa o mesmo produto na mesma linha (soma a quantidade).
  const buildProductKey = (originalId, name) => {
    const id =
      originalId != null && originalId !== '' ? String(originalId) : '';

    return id !== '' ? `id:${id}` : `name:${name || ''}`;
  };

  const addProductinCart = (product) => {
    const key = buildProductKey(product.id, product.name);

    // Procura uma linha do carrinho que corresponda ao MESMO produto:
    // as linhas guardam o id original da API em `productId`
    // (null quando a API não devolveu id).
    const existingIndex = cartProduct.findIndex((prd) => {
      if (buildProductKey(prd.productId, prd.name) === key) return true;

      // Compatibilidade com linhas salvas por versões antigas do carrinho
      // (sem o campo productId): agrupa pelo nome quando o id original
      // do produto vem da API.
      return (
        prd.productId == null &&
        key.startsWith('id:') &&
        prd.name === product.name
      );
    });

    let newProductsInCart;

    if (existingIndex >= 0) {
      // Produto já está no carrinho: só aumenta a quantidade
      newProductsInCart = cartProduct.map((prd, index) =>
        index === existingIndex ? { ...prd, quantity: prd.quantity + 1 } : prd
      );
    } else {
      // Produto novo: adiciona a linha com quantidade 1,
      // id único da linha e `productId` com o id original da API (ou null)
      newProductsInCart = [
        ...cartProduct,
        {
          ...product,
          id: makeRowId(),
          productId: product.id != null ? product.id : null,
          quantity: 1,
        },
      ];
    }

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
