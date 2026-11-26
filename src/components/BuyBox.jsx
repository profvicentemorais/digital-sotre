import { useState } from 'react';
import starIcon from '../assets/star-icon.svg';
import './BuyBox.css';

const formatCurrency = (value) => {
  if (typeof value !== 'number' || Number.isNaN(value)) return '';
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};

const BuyBox = ({
  name,
  reference,
  stars,
  rating,
  price,
  priceDiscount,
  description,
  children,
}) => {
  const [addedFeedback, setAddedFeedback] = useState(false);
  const hasDiscount = typeof priceDiscount === 'number' && priceDiscount < price;

  const handleBuy = () => {
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 3000);
  };

  return (
    <div className="ds-buybox">
      <h1 className="ds-buybox-name">{name}</h1>
      <p className="ds-buybox-reference">{reference}</p>

      <div className="ds-buybox-ratings">
        <span className="ds-buybox-stars">
          {stars}
          <img src={starIcon} alt="" width={14} height={14} />
        </span>
        <span className="ds-buybox-rating">({rating} avaliações)</span>
      </div>

      <div className="ds-buybox-prices">
        {hasDiscount ? (
          <>
            <span className="ds-buybox-price-main">{formatCurrency(priceDiscount)}</span>
            <span className="ds-buybox-price-old">{formatCurrency(price)}</span>
          </>
        ) : (
          <span className="ds-buybox-price-main">{formatCurrency(price)}</span>
        )}
      </div>

      <div className="ds-buybox-desc-block">
        <span className="ds-buybox-desc-label">Descrição do produto</span>
        <p className="ds-buybox-description">{description}</p>
      </div>

      <div className="ds-buybox-children">{children}</div>

      <button type="button" className="ds-buybox-cta" onClick={handleBuy}>
        COMPRAR
      </button>

      {addedFeedback && (
        <p className="ds-buybox-feedback" role="status">
          Produto adicionado à sacola de compras.
        </p>
      )}
    </div>
  );
};

export default BuyBox;
