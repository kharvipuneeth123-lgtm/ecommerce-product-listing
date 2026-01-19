'use client';

import { memo } from 'react';

function ProductCard({ product, isFav, onToggleFavorite }) {
  return (
    <div className={`border p-4 rounded ${isFav ? 'border-red-500' : ''}`}>
      <img src={product.image} className="h-40 w-full object-cover" />
      <h3 className="font-bold mt-2">{product.title}</h3>
      <p>₹{product.price}</p>
      <p>⭐ {product.rating.rate}</p>

      <button
        className="mt-2 text-red-500"
        onClick={() => onToggleFavorite(product.id)}
      >
        {isFav ? '❤️ Favorited' : '🤍 Add to Favorites'}
      </button>
    </div>
  );
}

export default memo(ProductCard);
