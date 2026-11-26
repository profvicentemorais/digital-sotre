import { useEffect, useState } from 'react';
import arrowLeft from '../assets/arrow-left.svg';
import arrowRight from '../assets/arrow-right.svg';
import { sanitizeUrl } from '../utils/security';
import './Gallery.css';

const normalizeDimension = (value) => {
  if (!value) return undefined;
  const str = String(value).trim();
  return /^\d+$/.test(str) ? `${str}px` : str;
};

const Gallery = ({
  className = '',
  width,
  height,
  radius = '0px',
  showThumbs = false,
  images = [],
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [images]);

  if (!images.length) return null;

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === images.length - 1;

  const handlePrev = () => {
    if (!isFirst) setCurrentIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (!isLast) setCurrentIndex((prev) => prev + 1);
  };

  const maxWidth = normalizeDimension(width);
  const frameHeight = normalizeDimension(height);

  return (
    <div
      className={`ds-gallery ${className}`.trim()}
      style={{ maxWidth: maxWidth || '100%' }}
    >
      <div
        className="ds-gallery-viewport"
        style={{
          borderRadius: radius,
          aspectRatio: width && height ? `${parseInt(width, 10)} / ${parseInt(height, 10)}` : undefined,
          maxHeight: frameHeight,
        }}
      >
        <div
          className="ds-gallery-track"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((img, index) => (
            <div key={`${img.src}-${index}`} className="ds-gallery-slide">
              <img
                src={sanitizeUrl(img.src, '/home-slide-1.jpeg')}
                alt={img.alt || `Imagem ${index + 1}`}
                className="ds-gallery-img"
                style={{ borderRadius: radius }}
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          className="ds-gallery-arrow ds-gallery-arrow--left"
          onClick={handlePrev}
          disabled={isFirst}
          aria-label="Imagem anterior"
        >
          <img src={arrowLeft} alt="" width={24} height={24} />
        </button>

        <button
          type="button"
          className="ds-gallery-arrow ds-gallery-arrow--right"
          onClick={handleNext}
          disabled={isLast}
          aria-label="Próxima imagem"
        >
          <img src={arrowRight} alt="" width={24} height={24} />
        </button>
      </div>

      {showThumbs && (
        <div className="ds-gallery-thumbs" role="tablist" aria-label="Miniaturas">
          {images.map((img, index) => (
            <button
              key={`thumb-${img.src}-${index}`}
              type="button"
              role="tab"
              aria-selected={index === currentIndex}
              className={`ds-gallery-thumb ${index === currentIndex ? 'active' : ''}`}
              style={{ borderRadius: radius }}
              onClick={() => setCurrentIndex(index)}
            >
              <img
                src={sanitizeUrl(img.src, '/product-image-1.png')}
                alt={img.alt || `Miniatura ${index + 1}`}
                style={{ borderRadius: radius }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;
