import { Link } from 'react-router-dom';
import Layout from './Layout';
import Gallery from '../components/Gallery';
import Section from '../components/Section';
import ProductListing from '../components/ProductListing';
import { featuredCollections, homeSlides, products } from '../data/products';
import './HomePage.css';

const HomePage = () => {
  const trendingProducts = products.slice(0, 8);

  return (
    <Layout>
      <div className="ds-home-hero">
        <Gallery
          images={homeSlides}
          width="1440"
          height="681"
          radius="0px"
        />
      </div>

      <div className="container">
        <Section title="Coleções em destaque" titleAlign="center">
          <div className="ds-collections-grid">
            {featuredCollections.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className="ds-collection-card"
                aria-label={item.title}
              >
                <img src={item.image} alt={item.title} />
              </Link>
            ))}
          </div>
        </Section>

        <Section
          title="Produtos em alta"
          titleAlign="left"
          link={{ text: 'Ver todos →', href: '/produtos' }}
        >
          <ProductListing products={trendingProducts} columns={4} />
        </Section>
      </div>
    </Layout>
  );
};

export default HomePage;
