import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from './Layout';
import FilterGroup from '../components/FilterGroup';
import Section from '../components/Section';
import ProductListing from '../components/ProductListing';
import { filterGroupsConfig, products } from '../data/products';
import { sanitizeSearchQuery } from '../utils/security';
import './ProductListingPage.css';

const ALLOWED_SORT_VALUES = new Set(['relevance', 'price_asc', 'price_desc']);

const ProductListingPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('relevance');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedGenders, setSelectedGenders] = useState([]);
  const [selectedCondition, setSelectedCondition] = useState('');

  const rawFilter = searchParams.get('filter') || '';
  const searchQuery = sanitizeSearchQuery(rawFilter);

  const toggleMultiFilter = (setter) => (value) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleSortChange = (event) => {
    const nextSort = event.target.value;
    if (ALLOWED_SORT_VALUES.has(nextSort)) {
      setSortBy(nextSort);
    }
  };

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedCategories([]);
    setSelectedGenders([]);
    setSelectedCondition('');
    setSortBy('relevance');
    if (searchQuery) {
      setSearchParams({});
    }
  };

  const filteredProducts = useMemo(() => {
    const queryLower = searchQuery.toLowerCase();

    const filtered = products.filter((item) => {
      if (queryLower) {
        const searchable = `${item.name} ${item.brand} ${item.reference} ${item.category}`.toLowerCase();
        if (!searchable.includes(queryLower)) return false;
      }

      if (selectedBrands.length > 0 && !selectedBrands.includes(item.brand)) {
        return false;
      }

      if (selectedCategories.length > 0) {
        const matchesCategory = selectedCategories.some((cat) =>
          item.reference.toLowerCase().includes(cat.toLowerCase())
        );
        if (!matchesCategory) return false;
      }

      if (selectedGenders.length > 0 && !selectedGenders.includes(item.gender)) {
        return false;
      }

      if (selectedCondition && item.condition !== selectedCondition) {
        return false;
      }

      return true;
    });

    const getEffectivePrice = (item) =>
      typeof item.priceDiscount === 'number' ? item.priceDiscount : item.price;

    if (sortBy === 'price_asc') {
      return [...filtered].sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    }
    if (sortBy === 'price_desc') {
      return [...filtered].sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    }

    return filtered;
  }, [searchQuery, selectedBrands, selectedCategories, selectedGenders, selectedCondition, sortBy]);

  const filterStateMap = {
    brand: { value: selectedBrands, onChange: toggleMultiFilter(setSelectedBrands) },
    category: { value: selectedCategories, onChange: toggleMultiFilter(setSelectedCategories) },
    gender: { value: selectedGenders, onChange: toggleMultiFilter(setSelectedGenders) },
    condition: {
      value: selectedCondition,
      onChange: (val) => setSelectedCondition((prev) => (prev === val ? '' : val)),
    },
  };

  const hasActiveFilters =
    Boolean(searchQuery) ||
    selectedBrands.length > 0 ||
    selectedCategories.length > 0 ||
    selectedGenders.length > 0 ||
    Boolean(selectedCondition);

  const sectionTitle = searchQuery
    ? `Resultados para "${searchQuery}" - ${filteredProducts.length} produtos encontrados`
    : `${filteredProducts.length} produtos encontrados`;

  return (
    <Layout>
      <div className="container ds-listing-page">
        <aside className="ds-listing-sidebar" aria-label="Ordenação e filtros">
          <div className="ds-sort-box">
            <label htmlFor="sort-select" className="ds-sort-label">
              Ordenar por
            </label>
            <select
              id="sort-select"
              className="ds-sort-select"
              value={sortBy}
              onChange={handleSortChange}
            >
              <option value="relevance">Mais relevantes</option>
              <option value="price_asc">Menor preço</option>
              <option value="price_desc">Maior preço</option>
            </select>
          </div>

          <div className="ds-filter-card">
            <div className="ds-filter-card-header">
              <h2 className="ds-filter-card-title">Filtrar por</h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="ds-filter-clear"
                  onClick={clearAllFilters}
                >
                  Limpar
                </button>
              )}
            </div>
            <hr className="ds-filter-divider" />

            {filterGroupsConfig.map((group) => (
              <FilterGroup
                key={group.key}
                name={group.key}
                title={group.title}
                inputType={group.inputType}
                options={group.options}
                selectedValues={filterStateMap[group.key].value}
                onChange={filterStateMap[group.key].onChange}
              />
            ))}
          </div>
        </aside>

        <div className="ds-listing-results">
          <Section title={sectionTitle} titleAlign="left">
            <ProductListing products={filteredProducts} columns={3} />
          </Section>
        </div>
      </div>
    </Layout>
  );
};

export default ProductListingPage;
