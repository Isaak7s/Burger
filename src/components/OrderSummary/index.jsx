import { useCart } from '../../hooks/CartContext';
import { formatPrice } from '../../utils/formatprice';
import { Container, Title, ItemsList, Item, Total } from './styles';

export function OrderSummary() {
  const { cartProduct } = useCart();

  const items = cartProduct.map((prd) => (
    <Item key={prd.id}>
      <span>{prd.name || 'Item'}</span>
      <span>
        {prd.quantity}x - {formatPrice(prd.price)}
      </span>
    </Item>
  ));

  const total = cartProduct.reduce(
    (sum, prd) => sum + prd.quantity * prd.price,
    0
  );

  const formattedTotal = formatPrice(total);

  return (
    <Container>
      <Title>Resumo do Pedido</Title>
      <ItemsList>
        {items.length > 0 ? items : <span>Nenhum item no carrinho</span>}
      </ItemsList>
      <Total>
        <span>Total</span>
        <span>{formattedTotal}</span>
      </Total>
    </Container>
  );
}
