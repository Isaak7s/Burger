import { useCart } from '../../hooks/CartContext';
import { formatPrice } from '../../utils/formatprice';
import { Container, Title, ItemsList, Item, Total } from './styles';

export function OrderSummary() {
  const { cartProduct } = useCart();

  // Filtrar apenas itens com quantity > 0 para remover "item fantasma"
  const validItems = cartProduct.filter((prd) => prd.quantity > 0);

  const items = validItems.map((prd) => (
    <Item key={prd.id}>
      <span>{prd.name || 'Item'}</span>
      <span>
        {prd.quantity}x - {formatPrice(prd.price)}
      </span>
    </Item>
  ));

  const total = validItems.reduce(
    (sum, prd) => sum + prd.quantity * prd.price,
    0
  );

  const formattedTotal = formatPrice(total);

  return (
    <Container>
      <Title>Resumo do Pedido</Title>
      <ItemsList>
        {validItems.length > 0 ? items : <span>Nenhum item no carrinho</span>}
      </ItemsList>
      <Total>
        <span>Total</span>
        <span>{formattedTotal}</span>
      </Total>
    </Container>
  );
}
