import { Link } from 'react-router-dom';
import { sanitizeUrl } from '../utils/security';
import './ProductCard.css';

const formatCurrency = (value) => {
  if (typeof value !== 'number' || Number.isNaN(value)) return '';
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};

const ProductCard = ({ id, image, name, category = 'Tênis', price, priceDiscount }) => {
  const safeImage = sanitizeUrl(image, '/product-thumb-1.png');
  const hasDiscount = typeof priceDiscount === 'number' && priceDiscount < price;
  const discountPercent = hasDiscount
    ? Math.round(((price - priceDiscount) / price) * 100)
    : 0;

  const targetRoute = id ? `/product/${id}` : '/produtos';

  return (
    <Link to={targetRoute} className="ds-product-card">
      <div className="ds-product-card-media">
        {hasDiscount && (
          <span className="ds-product-badge">{discountPercent}% OFF</span>
        )}
        <img
          src={safeImage}
          alt={name}
          className="ds-product-image"
          width={292}
          height={321}
          loading="lazy"
        />
      </div>

      <div className="ds-product-info">
        <span className="ds-product-category">{category}</span>
        <h3 className="ds-product-name">{name}</h3>

        <div className="ds-product-prices">
          <span className={hasDiscount ? 'ds-price-original--strike' : 'ds-price-current'}>
            {formatCurrency(price)}
          </span>
          {hasDiscount && (
            <span className="ds-price-current">
              {formatCurrency(priceDiscount)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
