import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setUserName } from '../redux/cartSlice';


function Home() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const storedName = useSelector((state) => state.cart.userName);
  const [inputField, setInputField] = useState(storedName);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputField.trim()) {
      dispatch(setUserName(inputField.trim()));
      navigate("/menu");
    }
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
          👋 Welcome! Please start by telling us your name:
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center gap-4 justify-center"
        >
          <input
            type="text"
            value={inputField}
            onChange={(e) => setInputField(e.target.value)}
            placeholder="Your full name"
            className="rounded-full px-6 py-2 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-4 focus:ring-yellow-400 transition-all w-full sm:w-64"
          />
          {inputField && (
            <button
              type="submit"
              className="bg-yellow-400 text-gray-800 rounded-full px-8 py-2 font-semibold hover:bg-yellow-200 transition focus:ring-4 focus:ring-yellow-500 focus:ring-offset-2"
            >
              Start Ordering...
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default Home;
