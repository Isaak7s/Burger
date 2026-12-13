import PropTypes from 'prop-types';

import { useCart } from '../../hooks/CartContext';
import { CardButton } from '../CardButton';
import { Container, CardImg } from './styles';

export function CardProducts({ products }) {
  const { addProductinCart } = useCart();

  if (!products) return null;

  return (
    <Container>
      <div>
        <p>{products.name}</p>
        <br></br>
        <strong>{products.currentValue}</strong>
        <CardImg src={products.url} alt={products.name} />
      </div>
      <CardButton onClick={() => addProductinCart(products)} />
    </Container>
  );
}

// ✅ Corrigi de .prototype para .propTypes
CardProducts.propTypes = {
  products: PropTypes.object,
};
