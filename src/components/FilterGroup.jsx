import './FilterGroup.css';

const FilterGroup = ({
  title,
  inputType = 'checkbox',
  options = [],
  selectedValues = [],
  onChange,
  name,
}) => {
  const groupName = name || title.toLowerCase().replace(/\s+/g, '-');

  const isChecked = (optionValue) => {
    if (Array.isArray(selectedValues)) {
      return selectedValues.includes(optionValue);
    }
    return selectedValues === optionValue;
  };

  return (
    <fieldset className="ds-filter-group">
      <legend className="ds-filter-group-title">{title}</legend>
      <div className="ds-filter-options">
        {options.map((option, index) => {
          const val = option.value ?? option.text;
          const inputId = `${groupName}-${index}`;

          return (
            <label key={`${groupName}-${val}`} htmlFor={inputId} className="ds-filter-label">
              <input
                id={inputId}
                type={inputType}
                name={groupName}
                value={val}
                checked={isChecked(val)}
                onChange={() => onChange && onChange(val)}
                className="ds-filter-input"
              />
              <span>{option.text}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
};

export default FilterGroup;
