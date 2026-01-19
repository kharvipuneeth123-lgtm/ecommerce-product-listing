'use client';
import { useEffect, useState } from "react";

import useProducts from '@/hooks/useProducts';
import ProductGrid from '@/components/ProductGrid/ProductGrid';

export default function FavoritesPage() {
  const { getAllProd, favorites, toggleFavorite } = useProducts();

  const favProducts = getAllProd.filter(p =>
    favorites.includes(p.id)
  );

  return (
    <ProductGrid
      products={favProducts}
      favorites={favorites}
      onToggleFavorite={toggleFavorite}
    />
  );
}
