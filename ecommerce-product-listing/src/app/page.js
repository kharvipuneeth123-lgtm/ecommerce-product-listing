'use client';
import React,{useEffect, useState} from 'react';
import useProducts from '@/hooks/useProducts';
import FilterBar from "@/components/FilterBar/FiliterBar";
import ProductGrid from '@/components/ProductGrid/ProductGrid';

export default function HomePage() {
  const { products,setProducts, favorites, toggleFavorite,setCategoryList } = useProducts();
  // const [products,setProducts]=useState([])

   useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        console.log("data loadeddd.....",data)

        const categories = ["All"];
        data.map(p => {
          if (!categories.includes(p.category)) {
            categories.push(p.category);
          }
        });
        setCategoryList(categories)
      })
      .catch(() => {
      alert("Something went wrong!!!!")
      });
  }, []);

  return (
    <>
      <FilterBar />
      <ProductGrid
        products={products}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
    </>
  );
}
