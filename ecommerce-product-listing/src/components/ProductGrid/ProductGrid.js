'use client';

import ProductCard from '../ProductCard/ProductCard';

export default function ProductGrid({ products, favorites, onToggleFavorite }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-6">
      {products.map(p => (
        <ProductCard
          key={p.id}
          product={p}
          isFav={favorites.includes(p.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
