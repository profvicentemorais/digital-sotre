import { Link, useParams } from 'react-router-dom';
import Layout from './Layout';
import Gallery from '../components/Gallery';
import BuyBox from '../components/BuyBox';
import ProductOptions from '../components/ProductOptions';
import Section from '../components/Section';
import ProductListing from '../components/ProductListing';
import { products } from '../data/products';
import { validateProductId } from '../utils/security';
import './ProductViewPage.css';

const ProductViewPage = () => {
  const { id } = useParams();
  const validId = validateProductId(id);
  const product = validId ? products.find((item) => item.id === validId) : null;

  if (!product) {
    return (
      <Layout>
        <div className="container ds-not-found">
          <h1>Produto não encontrado</h1>
          <p>O item solicitado não está disponível ou o identificador informado é inválido.</p>
          <Link to="/produtos" className="ds-not-found-link">
            Ver todos os produtos
          </Link>
        </div>
      </Layout>
    );
  }

  const recommendedProducts = products
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  return (
    <Layout>
      <div className="container ds-product-view">
        <nav className="ds-breadcrumb" aria-label="Caminho de navegação">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/produtos">Produtos</Link>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="ds-breadcrumb-current">{product.name}</span>
        </nav>

        <div className="ds-product-detail-grid">
          <div className="ds-product-detail-gallery">
            <Gallery
              images={product.images}
              showThumbs
              width="700"
              height="570"
              radius="4px"
            />
          </div>

          <div className="ds-product-detail-buybox">
            <BuyBox
              name={product.name}
              reference={product.reference}
              stars={product.stars}
              rating={product.rating}
              price={product.price}
              priceDiscount={product.priceDiscount}
              description={product.description}
            >
              <ProductOptions
                label="Tamanho"
                options={product.sizes}
                radius="4px"
                shape="square"
                type="text"
              />
              <ProductOptions
                label="Cor"
                options={product.colors}
                shape="circle"
                type="color"
              />
            </BuyBox>
          </div>
        </div>

        <Section
          title="Produtos recomendados"
          titleAlign="left"
          link={{ text: 'Ver todos', href: '/products' }}
        >
          <ProductListing products={recommendedProducts} columns={4} />
        </Section>
      </div>
    </Layout>
  );
};

export default ProductViewPage;
