import React from "react";
import Carousel from "../components/Carousel";
import Features from "../components/Features";
import Categories from "../components/Categories";
import OfferCard from "../components/OfferCard";
import RecentProduct from "../components/RecentProduct";
import { useFatch } from "../hook/useFatch";
import { apiUrl } from "../api.js";

function Home({ categories }) {
  const { data: products, error, loading } = useFatch(apiUrl("/products"));

  return (
    <>
      <Carousel />
      <Features />
      <Categories categories={categories} />
      <OfferCard />
      <RecentProduct products={products} />
    </>
  );
}

export default Home;