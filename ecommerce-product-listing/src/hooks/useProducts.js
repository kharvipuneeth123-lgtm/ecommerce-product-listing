import { useContext, useMemo } from 'react';
import { ProductContext } from '../context/ProductsContext';

export default function useProducts() {
  const ctx = useContext(ProductContext);

  const visibleProducts = useMemo(() => {
    let result = ctx.products;

    if (ctx.category !== 'All') {
      result = result.filter(p => p.category === ctx.category);
    }

    if (ctx.rating > 0) {
      result = result.filter(p => p.rating.rate >= ctx.rating);
    }

    result = [...result].sort((a, b) =>
      ctx.sort === 'asc' ? a.price - b.price : b.price - a.price
    );

    return result;
  }, [ctx.products, ctx.category, ctx.rating, ctx.sort]);

  return {
    products: visibleProducts,
    getAllProd:ctx.products,
    setProducts:ctx.setProducts,
    favorites: ctx.favorites,
    toggleFavorite: ctx.toggleFavorite,
    setCategory: ctx.setCategory,
    setRating: ctx.setRating,
    setSort: ctx.setSort,
    categoryList:ctx.categoryList,
    setCategoryList : ctx.setCategoryList,
    setGetAllProd:ctx.setProducts
  };
}
