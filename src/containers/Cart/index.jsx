import Logo1 from '../../assets/Logo1.jpg';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { OrderSummary } from '../../components/OrderSummary';
import { CartItensView } from './../../components/CartItensView/index';
import {
  ContainerHeader,
  NavContent,
  CheckoutContent,
  ContentItens,
} from './styles';

export function Cart() {
  return (
    <ContainerHeader>
      <Header />

      <NavContent>
        <img src={Logo1} />
      </NavContent>

      <CheckoutContent>
        <h1>Checkout - Pedido</h1>
        <hr></hr>
      </CheckoutContent>

      <ContentItens>
        <CartItensView />
        <OrderSummary />
      </ContentItens>

      <Footer />
    </ContainerHeader>
  );
}
