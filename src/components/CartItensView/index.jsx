import { Table } from '../index';

export function CartItensView() {
  return (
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
    </Table.Root>
  );
}
