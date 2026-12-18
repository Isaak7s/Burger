import { useCart } from '../../hooks/CartContext';
import { Table } from '../Table';
import { ConteinerTable } from './styles';

export function CartItensView() {
  const { cartProduct, increaseProductinCart, decreaseProductinCart } =
    useCart();
  console.log(cartProduct);

  return (
    <ConteinerTable>
      <Table.Root>
        <Table.Header className="img">
          <Table.Tr className="img">
            <Table.Th className="img">Imagem</Table.Th>
            <Table.Th className="img">Itens</Table.Th>
            <Table.Th className="img">Preço</Table.Th>
            <Table.Th className="img">Quantidade</Table.Th>
            <Table.Th className="img">Total</Table.Th>
          </Table.Tr>
        </Table.Header>

        <Table.Body className="img">
          {cartProduct?.length > 0 ? (
            cartProduct.map((product) => (
              <Table.Tr key={product.id} className="img">
                <Table.Td className="img">
                  <img src={product.url} alt={product.name} />
                </Table.Td>
                <Table.Td className="img">{product.name}</Table.Td>
                <Table.Td className="valorFormatado">
                  {product.currencyValue}
                </Table.Td>
                <Table.Td className="img">
                  <Table.ButtonGroup className="img">
                    <button onClick={() => decreaseProductinCart(product.id)}>
                      -
                    </button>
                    <span className="img">{product.quantity}</span>
                    <button onClick={() => increaseProductinCart(product.id)}>
                      +
                    </button>
                  </Table.ButtonGroup>
                </Table.Td>
                <Table.Td className="img">
                  {/* Se tiver o formatPrice, use ele aqui */}
                  <strong className="img">
                    R$ {product.quantity * product.price}
                  </strong>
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
    </ConteinerTable>
  );
}
