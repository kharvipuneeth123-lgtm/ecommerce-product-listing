'use client';

import { createContext, useEffect, useState, useCallback } from 'react';
import productsData from '@/data/products.json';

export const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products,setProducts] = useState([]);
  const [category, setCategory] = useState('All');
  const [rating, setRating] = useState(0);
  const [sort, setSort] = useState('asc');
  const [categoryList, setCategoryList] = useState([]);
  const [getAllProd,setGetAllProd]=useState([])

  const [favorites, setFavorites] = useState(() => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem('favorites');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = useCallback((id) => {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(f => f !== id)
        : [...prev, id]
    );
  }, []);

  return (
    <ProductContext.Provider value={{
      products,
      category,
      rating,
      sort,
      favorites,
      categoryList,
      getAllProd,
      setProducts,
      setCategory,
      setRating,
      setSort,
      toggleFavorite,
      setCategoryList,
      setGetAllProd
    }}>
      {children}
    </ProductContext.Provider>
  );
}
