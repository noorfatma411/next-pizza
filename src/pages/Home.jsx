import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const handleMenuClick = () => {
    navigate("/menu");
  };

  return (
    <div className="flex items-center justify-center px-36 py-36 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-xl text-center space-y-4">
        <h1 className="text-4xl font-semibold text-gray-700 dark:text-white">
          The best pizza.
        </h1>
        <h2 className="text-4xl font-semibold text-yellow-400">
          Straight out of the oven, straight to you.
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          👋 Welcome! Click below to explore our menu:
        </p>

        <button
          onClick={handleMenuClick}
          className="bg-yellow-400 text-gray-800 rounded-full px-8 py-2 font-semibold hover:bg-yellow-200 transition focus:ring-4 focus:ring-yellow-500 focus:ring-offset-2"
        >
          View Menu 🍕
        </button>
      </div>
    </div>
  );
}

export default Home;
