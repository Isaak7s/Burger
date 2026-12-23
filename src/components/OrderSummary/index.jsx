import { Container, Title, ItemsList, Total } from './styles';
export function OrderSummary() {
  return (
    <Container>
      <Title>Resumo do Pedido</Title>
      <ItemsList>{/* Items will be rendered here */}</ItemsList>
      <Total>
        <span>Total</span>
        <span>R$ 0,00</span>
      </Total>
    </Container>
  );
}
