import React from 'react'
//import Navbar from '../components/Navbar'
import ProductCard from '../components/ProductCard'
// import { products } from '../data'
// import HeroPage from '../components/HeroPage'
import { useEffect, useState } from 'react'
// import TopBar from '../components/topBar'
// import Navbar from '../components/Navbar'
import Carousel from '../components/Carousel'
import Features from '../components/Features'
import Categories from '../components/Categories'
import IteamProduct from '../components/IteamProduct'
import OfferCard from '../components/OfferCard'
import RecentProduct from '../components/RecentProduct'
import { useFatch } from '../hook/useFatch'
// import Footer from '../components/Footer'


function Home({categories}) {

  const{data:products,error,loading}= useFatch("http://localhost:7000/products")
//   const [product, setProduct] = useState([])
//   // 
//   const getProductFromApi = async () => {
//   try {
//     const res = await fetch('http://localhost:7000/products');
//     if (!res.ok) {
//         throw new Error(`HTTP error! status: ${res.status}`);
//     }
//     const data = await res.json();
//     setProduct(data);
//   } catch (error) {
//     console.error("Fetch error:", error);
//   }
// }
//    useEffect(()=>{
//     getProductFromApi();
//    }, [])

  return (
  <>
    
    <Carousel/>
    <Features/>
    <Categories categories={categories}/>
    {/* <IteamProduct/> */}
    <OfferCard/>
    <RecentProduct products={products}/>
    
   
    

    
  </>
);
}

export default Home