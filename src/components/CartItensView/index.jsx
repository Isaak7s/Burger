import { useCart } from '../../hooks/CartContext';
import { Table } from '../index';
import { ConteinerTable } from './styles';

export function CartItensView() {
  const { CartProvider, increaseProductinCart, decreaseProductinCart } =
    useCart();
  return (
    <ConteinerTable>
      <Table.Root>
        <Table.Header>
          <Table.Tr>
            <Table.Th></Table.Th>
            <Table.Th>Iteins</Table.Th>
            <Table.Th>Preco</Table.Th>
            <Table.Th>Quantidade</Table.Th>
            <Table.Th>Total</Table.Th>
          </Table.Tr>
        </Table.Header>
        <Table.Body>
          {CartProvider?.length ? (
            CartProvider.map((product) => (
              <Table.Tr key={product.id}>
                <Table.Td>
                  <img src={product.url} />
                </Table.Td>
                <Table.Td>{product.name}</Table.Td>
                <Table.Td>{product.currencyValue}</Table.Td>
                <Table.Td>{product.quantity}</Table.Td>
                <Table.Td>{product.quantity}</Table.Td>
              </Table.Tr>
            ))
          ) : (
            <div>VAzio</div>
          )}
        </Table.Body>
      </Table.Root>
    </ConteinerTable>
  );
}
