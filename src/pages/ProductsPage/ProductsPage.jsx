import React, { useState, useEffect } from 'react';
import './ProductsPage.css';
import ProductList from '../../components/ProductList/ProductList';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          searchQuery
            ? `https://dummyjson.com/products/search?q=${searchQuery}`
            : 'https://dummyjson.com/products'
        );
        const data = await response.json();
        setProducts(data.products || []);
        setError(null);
      } catch (err) {
        setError('Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchQuery]);

  return (
    <div>
      <h1>Каталог товаров</h1>
      <input
        type="text"
        placeholder="Поиск продуктов"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      {loading && <p>Загрузка...</p>}
      {error && <p>{error}</p>}
      {!loading && !products.length && <p>Продукт не найден</p>}
      <ProductList products={products} />
    </div>
  );
}

export default ProductsPage;