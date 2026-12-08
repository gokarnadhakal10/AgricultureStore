import React, { useEffect, useState } from "react";
import { Link } from "react-router";


import hero from '../assets/HomeHero.png';
import vegetable from '../assets/vegetable.jpg';
import Fruit from '../assets/fruits.jpg';
import Grain from '../assets/Grains.jpg';
import seed from '../assets/seeds.jpg';
import Fertilizer from '../assets/Fertilizers.jpg';
import Medicinal from '../assets/MedicinalPlants.jpg';
import tools from '../assets/tools.jpg';
import flowers from '../assets/flowers.jpg';

import potato from '../assets/potato.jpg';
import orange from '../assets/orange.jpg';
import hoe from '../assets/hoe.jpg';
import tulasi from '../assets/Tulasi.jpg';
import Aster from '../assets/Aster.jpg';
import Urea from '../assets/Urea.png';
import wheat from '../assets/wheat.jpg';
import Pessticide from '../assets/Pessticide.jpg';

import Farmer from '../assets/Farmerhero.jpg';

function Home() {
  const [products, setProducts] = useState([]);

useEffect(() => {
    fetch("http://localhost:5000/api/products")
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                setProducts(data.products);
            }
        })
        .catch(err => console.log("Product Error:", err));
}, []);
  return (
<div className="">   
<section
  className="relative min-h-150 w-full flex items-center justify-center bg-cover bg-center"
  style={{ backgroundImage: `url(${hero})` }}
>
  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/50"></div>

  {/* Hero content */}
  <div className="relative z-10 max-w-3xl px-6 text-center text-white">

    <h1 className="mb-6 text-4xl font-bold md:text-6xl">
      Fresh from Our Farms, Healthy for Your Family
    </h1>

    <p className="mb-8 text-lg leading-relaxed md:text-xl">
      Get fresh fruits, vegetables, and quality agricultural products
      directly from farmers near you. Shop according to your needs,
      support local farmers, and enjoy healthier living with fresh,
      farm-grown produce.
    </p>

    <div className="flex flex-wrap justify-center gap-4">
      <button className="rounded-lg bg-green-600 px-7 py-3 font-semibold text-white transition hover:bg-green-700">
        Shop Fresh Produce
      </button>

      <button className="rounded-lg border-2 border-white px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-green-800">
        Sell Your Products
      </button>
    </div>

  </div>
</section>

{/* OUR PRODUCTS SECTION */}

<section className="py-16 px-6 md:px-12 bg-gray-50">

    <div className="flex justify-between items-center mb-8">

        <div>
            <h2 className="text-3xl font-bold text-black">
                Our Products
            </h2>

            <p className="text-gray-500 mt-2">
                Explore our fresh agricultural products.
            </p>
        </div>

        <Link
            to="/products"
            className="text-green-700 hover:text-white font-semibold bg-green-200 hover:bg-green-900 px-4 py-2 rounded-lg transition"
        >
            View All Products 
        </Link>

    </div>

    {/* PRODUCT GRID */}

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {products.slice(0, 4).map(product => (

            <div
                key={product.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
            >

                {/* PRODUCT IMAGE */}
                <img
                    src={`http://localhost:5000/uploads/products/${product.image}`}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                />

                {/* PRODUCT DETAILS */}
                <div className="p-4">

                    <span className="text-sm text-green-700 bg-green-100 px-3 py-1 rounded-full">
                        {product.category}
                    </span>

                    <h3 className="text-lg font-bold mt-3">
                        {product.name}
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                        Farmer: {product.farmer_name || "Admin"}
                    </p>

                    <p className="text-green-700 text-xl font-bold mt-3">
                        Rs. {Number(product.price).toLocaleString("en-IN")}
                        <span className="text-sm text-gray-500 font-normal">
                            / {product.unit}
                        </span>
                    </p>

                    <p className="text-gray-500 text-sm mt-2">
                        Location: {product.location}
                    </p>

                    <Link
                        to="/login"
                        className="block text-center bg-green-700 text-white py-2 rounded-lg mt-4 hover:bg-green-800"
                    >
                        View Product
                    </Link>

                </div>

            </div>

        ))}

    </div>

</section>


{/* Explore our product */}
      <section className="mt-0">
        <h2 className=" mt-8 mb-4  h-10 text-2xl text-center font-bold bg-white" >Explore Our Products
        </h2>

       <div className ="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

    <div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={vegetable}
      alt="Fresh vegetable"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Vegetables
    </h4>
  </div>
  

  <div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={Fruit}
      alt="Fresh fruit"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Fruits
    </h4>
  </div>
 
  <div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={Grain}
      alt="Fresh Grain"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Grain
    </h4>
  </div>

    <div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={seed}
      alt="Fresh Herb"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Seeds
    </h4>
  </div>

   

     <div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={Fertilizer}
      alt="Fertilizer"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Fertilizers
    </h4>
  </div>

<div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={Medicinal}
      alt="Fresh medicine"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Medicinal Plants
    </h4>
  </div>


<div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={tools}
      alt="tools"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Tools
    </h4>
  </div>

<div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={flowers}
      alt="flowers"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Flowers
    </h4>
  </div>



  </div>
</section>
  



{/* Featured Products */}


      <section className="mt-0">
        <h2 className=" mt-8 mb-4  h-10 text-2xl text-center font-bold bg-white" >Featured Products
        </h2>

       <div className ="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

    <div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={potato}
      alt="potato"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Potato
    </h4>
  </div>
  

  <div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={orange}
      alt="Fresh fruit"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Orange
    </h4>
  </div>
 
  <div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={hoe}
      alt="hoe"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Hoe
    </h4>
  </div>

    <div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={tulasi}
      alt="tulasi"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Tulasi
    </h4>
  </div>

   

     <div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={Aster}
      alt="Aster"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
     Aster
    </h4>
  </div>

<div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={Urea}
      alt="Urea"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Urea
    </h4>
  </div>


<div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={wheat}
      alt="Wheat"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Wheats
    </h4>
  </div>

<div className="overflow-hidden rounded-lg bg-white p-4 shadow-md">
    <img
      src={Pessticide}
      alt="Pessticide"
      className="h-48 w-full rounded-lg object-cover"
    />

    <h4 className="mt-3 text-center text-xl font-bold text-green-800">
      Pessticide
    </h4>
  </div>



  </div>
</section>
 
{/* Farmer image with paddy */}

<section className=" mt-4 mb-4 relative flex h-64 w-full items-center justify-end overflow-hidden">
  {/* Background image inside text */}
 <img
  src={Farmer}
  alt="Local Farmer"
  className="absolute inset-0 h-full w-full object-cover object-center "
/>

  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/30"></div>

  {/* Content */}
  <div className="relative z-10 max-w-3xl px-6  text-white">

    <h1 className="mb-4 text-2xl font-bold md:text-4xl">
      Supporting Local Farmers
    </h1>

    <p className="text-sm leading-relaxed md:text-base">
     “Every farmer is a seed of hope, nurturing the earth to feed generations. By choosing locally grown products, we honor their hard work and dedication. Together, we can empower farming communities, create opportunities, and build a stronger future. Let’s grow together toward a greener, healthier, and more sustainable tomorrow.”
     </p>

  </div>

</section>


{/* Why choose us */}


        <section className="mt-4 mb-4 px-4 py-4">
           <h2 className=" mt-8 mb-4 text-2xl font-bold text-center "> Why Choose us ? </h2>
          <div className=" mt-6 mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <div className="overflow-hidden rounded-lg bg-green-200 p-4 shadow-md">
              <h2 className = "text-2xl font bold ">🌱 Fresh & Quality Products</h2>
              <p>Carefully selected agricultural products.</p>

            </div>

            <div className="overflow-hidden rounded-lg bg-green-200 p-4 shadow-md">
             <h2 className = "text-2xl font bold "> 🤝 Supporting Local Farmers </h2>
             <p>Helping farmers grow and reach more customers.</p>
            </div>

              <div className="overflow-hidden rounded-lg bg-green-200 p-4 shadow-md">
             <h2 className = "text-2xl font bold "> 🚚 Convenient Shopping </h2>
             <p>Agricultural products in one easy-to-access marketplace</p>
            </div>
             <div className="overflow-hidden rounded-lg bg-green-200 p-4 shadow-md">
             <h2 className = "text-2xl font bold "> 🛡️ Trusted Marketplace </h2>
             <p> Connecting buyers with reliable sellers.</p>
            </div>

          </div>

        </section>


       
    
  </div>
  
  );
}

export default Home;