import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { CardProducts, Header, Footer } from '../../components';
import { api } from '../../services/api';
import { formatPrice } from '../../utils/formatprice';
import {
  Container,
  Banner,
  CategoryMenu,
  ProductConteiner,
  ButtonCategory,
} from './styles';

export function Menu() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // 1. Pega a categoria da URL instantaneamente. Se não houver, assume '0' (Tudo)
  const activeCategory = searchParams.get('category') || '0';

  // 2. Filtra os produtos comparando tudo como String para evitar erro de tipo (Number vs String)
  const filteredProducts =
    activeCategory === '0'
      ? products
      : products.filter(
          (product) => String(product.category_id) === String(activeCategory)
        );

  // 3. Carrega os dados da API apenas uma vez
  useEffect(() => {
    async function loadData() {
      try {
        const { data: categoriesData } = await api.get('/listCategories');
        const { data: productsData } = await api.get('/listProducts');

        const NewProducts = productsData.map((product) => ({
          currentValue: formatPrice(product.price),
          ...product,
        }));

        setCategories(categoriesData);
        setProducts(NewProducts);
      } catch (error) {
        console.error('Erro ao carregar dados da API:', error);
      }
    }
    loadData();
  }, []);

  return (
    <Container>
      <Header />
      <Banner>
        <h1>
          O MELHOR <br /> HAMBURGUER <br /> ESTA AQUI!
        </h1>
      </Banner>

      <CategoryMenu>
        {/* Botão "Tudo" - Redireciona para /menu sem parâmetros */}
        <ButtonCategory
          onClick={() => navigate('/Menu', { replace: true })}
          $isActive={activeCategory === '0'}
        >
          Tudo
        </ButtonCategory>

        {categories.map((category) => (
          <ButtonCategory
            key={category.id}
            $isActive={String(category.id) === String(activeCategory)}
            onClick={() => {
              // ALTERADO: /menu em minúsculo
              navigate(`/Menu?category=${category.id}`, { replace: true });
            }}
          >
            {category.name}
          </ButtonCategory>
        ))}
      </CategoryMenu>

      <ProductConteiner>
        {filteredProducts.map((product) => (
          <CardProducts products={product} key={product.id} />
        ))}
      </ProductConteiner>
      <Footer />
    </Container>
  );
}
