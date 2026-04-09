import React, { useEffect, useState } from "react";

const About = () => {

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(data);
  }, []);

  const removeFromCart = (id) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart = cart.filter(item => item.id !== id);

    localStorage.setItem("cart", JSON.stringify(cart));
    setCartItems(cart);
  };

  return (
    <div className="h-screen">
      <h1 className="font-semibold text-3xl p-10">My Cart</h1>

      <div className="grid grid-cols-4 gap-6 px-8 pb-10">
        {cartItems.map((item) => (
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

           
              <p className="text-white mt-2">
                Quantity: {item.quantity}
              </p>

              <button
                onClick={() => removeFromCart(item.id)}
                className="w-full mt-4 bg-red-500 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
