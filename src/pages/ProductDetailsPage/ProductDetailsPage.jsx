import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetailsPage.css';

function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch product details');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return <p>Продукт не найден</p>;

  return (
    <div className="product-details-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        Назад
      </button>
      <h1 className="title">{product.title}</h1>
      <img className="image" src={product.thumbnail} alt={product.title} />
      <p className="description">{product.description}</p>
      <p className="info">Цена: ${product.price}</p>
      <p className="info">Скидка: {product.discountPercentage}%</p>
      <p className="info">Рейтинг: {product.rating}</p>
      <p className="info">В наличии: {product.stock}</p>
      <p className="info">Бренд: {product.brand}</p>
      <p className="info">Категория: {product.category}</p>
      <p className="info">Вес: {product.weight || 'N/A'}</p>
      <p className="info">
        Доступность: {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
      </p>
    </div>
  );
}

export default ProductDetailsPage;