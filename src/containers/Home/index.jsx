import {
  CarouselCategory,
  CarouselProducts,
  Footer,
  Header,
} from '../../components';
import { ContainerHeader, CarouselContainer } from './styles';

export function Home() {
  return (
    <ContainerHeader>
      <Header />

      <main>
        <h1>Bem-vindo!</h1>
      </main>

      <CarouselContainer>
        <section>
          <CarouselCategory />
          <CarouselProducts />
        </section>
      </CarouselContainer>
      <Footer />
    </ContainerHeader>
  );
}

export default Home;
