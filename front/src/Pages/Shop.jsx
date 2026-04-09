import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const shop = () => {
   
    const [products, setProducts] = useState([])
    const [search, setSearch] = useState("")
   

  useEffect(() => {
    const getApi = async () => {
      const res = await fetch("https://dummyjson.com/products?limit=50");
      const data = await res.json();

      setProducts(data.products)
    };
    getApi();
  }, []);
  const searchbar = products.filter(item => item.title.toLowerCase().includes(search.toLowerCase()))
  


  const addToCart = (product) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Item added to cart ✅");
};

  return (
    <div className="h-screen bg-black">
      <h1 className="font-semibold text-3xl p-10">All Products</h1>
      <div className="p-4">
        <input
        onChange={(e)=> setSearch(e.target.value)}
          className="text-white border p-5 w-[90%] rounded ml-15 "
          type="text"
          placeholder="Search Products"
        />
      </div>

       <div className="bg-black grid grid-cols-4 gap-6 px-8 pb-10">

        {searchbar.map((item) => (
          <div
            key={item.id}
            className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
          >
           
            <div className="h-48 bg-white flex items-center justify-center">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="h-full object-contain"
              />
            </div>

           
            <div className="p-4">
              <h2 className="font-semibold text-lg line-clamp-1">
                {item.title}
              </h2>

              <p className="text-gray-400 text-sm line-clamp-2 mt-1">
                {item.description}
              </p>

            
              <div className="flex justify-between items-center mt-3">
                <span className="text-green-400 font-bold">
                  ₹{item.price}
                </span>

                <span className="text-yellow-400 text-sm">
                  ⭐ {item.rating}
                </span>
              </div>

             
              <button onClick={() => addToCart(item)}   className="w-full mt-4 bg-green-500 py-2 rounded-lg hover:bg-green-600 transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}


export default shop;
