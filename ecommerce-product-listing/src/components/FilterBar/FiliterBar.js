'use client';
import { useEffect } from 'react';
import useProducts from '@/hooks/useProducts';

export default function FilterBar() {
  const { categoryList,setCategory, setRating, setSort } = useProducts();
  useEffect(() => {
    setCategory('All');
    setRating(0);
    setSort('asc');
  }, []);


  return (
    <div className="sticky top-0 bg-white p-4 flex gap-4 shadow">
      <select onChange={e => setCategory(e.target.value)}>
        {categoryList.map(cat => (
         <option key={cat} value={cat}>
        {cat}
    </option>
  ))}
      </select>

      <select onChange={e => setRating(Number(e.target.value))}>
        <option value="0">All Ratings</option>
        <option value="4">4★+</option>
        <option value="3">3★+</option>
        <option value="2">2★+</option>
      </select>

      <select onChange={e => setSort(e.target.value)}>
        <option value="asc">Price ↑</option>
        <option value="desc">Price ↓</option>
      </select>
    </div>
  );
}
