import ProductCard from './ProductCard';
import './ProductListing.css';

const ProductListing = ({ products = [], columns = 4 }) => {
  if (!products.length) {
    return (
      <div className="ds-product-empty">
        <p>Nenhum produto encontrado para os critérios selecionados.</p>
      </div>
    );
  }

  return (
    <div className={`ds-product-grid ds-product-grid--cols-${columns}`}>
      {products.map((product, index) => (
        <ProductCard
          key={product.id ?? `${product.name}-${index}`}
          id={product.id}
          name={product.name}
          category={product.category}
          image={product.image}
          price={product.price}
          priceDiscount={product.priceDiscount}
        />
      ))}
    </div>
  );
};

export default ProductListing;
