import { useState, useEffect } from 'react';
import CarouselModule from 'react-multi-carousel';
const Carousel = CarouselModule.default || CarouselModule;
import 'react-multi-carousel/lib/styles.css';
import { useNavigate } from 'react-router-dom';

import { api } from '../../services/api';
import {
  ContainerCarrocel,
  Title,
  ContainerIteis,
  CategoryNameButton,
} from './styles';

export function CarouselCategory() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadCategoris() {
      try {
        const { data } = await api.get('/listCategories');
        setCategories(data);
      } catch (error) {
        console.error('Erro ao carregar categorias:', error);
      }
    }
    loadCategoris();
  }, []);

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 7,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <ContainerCarrocel>
      <Title>Categorias</Title>

      <Carousel
        responsive={responsive}
        infinite={true}
        itemClass="carousel-item"
      >
        {categories &&
          categories.map((category) => (
            <ContainerIteis
              key={category.id}
              $imageUrl={category.url}
              // ALTERADO: /menu em minúsculo para bater com a rota
              //onClick={() => navigate(`/Menu?category=${category.id}`)}
            >
              <CategoryNameButton
                /*onClick={() =>
                  navigate({
                    pathname: '/Menu',
                    search: `?category=${category.id}`,
                  })
                }*/
                type="button" // Importante para botões dentro de forms ou carrosséis
                onClick={() => {
                  navigate(`/Menu?category=${category.id}`);
                }}
              >
                {category.name}
              </CategoryNameButton>
            </ContainerIteis>
          ))}
      </Carousel>
    </ContainerCarrocel>
  );
}
