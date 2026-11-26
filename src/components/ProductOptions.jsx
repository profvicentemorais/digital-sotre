import { useState } from 'react';
import './ProductOptions.css';

const SAFE_COLOR_REGEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

const ProductOptions = ({
  options = [],
  radius = '4px',
  shape = 'square',
  type = 'text',
  label,
  onSelect,
}) => {
  const [selected, setSelected] = useState(options[0] ?? null);

  const handleSelect = (option) => {
    setSelected(option);
    if (onSelect) onSelect(option);
  };

  return (
    <div className="ds-options-wrapper">
      {label && <span className="ds-options-label">{label}</span>}
      <div className="ds-options-list" role="radiogroup" aria-label={label || 'Opções do produto'}>
        {options.map((option) => {
          const isSelected = selected === option;
          const isCircle = shape === 'circle';
          const isColor = type === 'color';
          const safeColor = isColor && SAFE_COLOR_REGEX.test(option) ? option : '#CCCCCC';

          const style = {
            borderRadius: isCircle ? '50%' : radius,
            backgroundColor: isColor ? safeColor : undefined,
          };

          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={isColor ? `Cor ${option}` : `Opção ${option}`}
              className={`ds-option-item ds-option-item--${shape} ds-option-item--${type} ${
                isSelected ? 'selected' : ''
              }`}
              style={style}
              onClick={() => handleSelect(option)}
            >
              {!isColor && option}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProductOptions;
