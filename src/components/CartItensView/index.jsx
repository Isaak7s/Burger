import { useCart } from '../../hooks/CartContext';
import { formatPrice } from '../../utils/formatprice';
import { Table } from '../Table';

export function CartItensView() {
  const { cartProduct, increaseProductinCart, decreaseProductinCart } =
    useCart();

  // Filtrar itens com quantity > 0 para remover "item fantasma"
  const validItems = cartProduct.filter((prd) => prd.quantity > 0);

  return (
    <Table.Root>
      <Table.Header>
        <Table.Tr>
          <Table.Th></Table.Th>
          <Table.Th>Itens</Table.Th>
          <Table.Th>Preço</Table.Th>
          <Table.Th>Quantidade</Table.Th>
          <Table.Th>Total</Table.Th>
        </Table.Tr>
      </Table.Header>

      <Table.Body>
        {validItems.length > 0 ? (
          validItems.map((product) => (
            <Table.Tr key={product.id}>
              <Table.Td>
                <img src={product.url} alt={product.name} />
              </Table.Td>

              <Table.Td>{product.name}</Table.Td>
              <Table.Td>{product.currencyValue}</Table.Td>
              <Table.Td>
                <Table.ButtonGroup>
                  <button onClick={() => decreaseProductinCart(product.id)}>
                    -
                  </button>
                  <span>{product.quantity}</span>
                  <button onClick={() => increaseProductinCart(product.id)}>
                    +
                  </button>
                </Table.ButtonGroup>
              </Table.Td>
              <Table.Td>
                {/* Se tiver o formatPrice, use ele aqui */}
                <strong>{formatPrice(product.quantity * product.price)}</strong>
              </Table.Td>
            </Table.Tr>
          ))
        ) : (
          <Table.Tr>
            <Table.Td
              colSpan="5"
              style={{ textAlign: 'center', padding: '40px' }}
            >
              Seu carrinho está vazio 🍔
            </Table.Td>
          </Table.Tr>
        )}
      </Table.Body>
    </Table.Root>
  );
}
