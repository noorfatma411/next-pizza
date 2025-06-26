import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Footer() {
  const { cart } = useCart();
  const cartItems = Object.values(cart);

  let totalQuantity = 0;
  let totalPrice = 0;

  for (const item of cartItems) {
    totalQuantity += item.quantity;
    totalPrice += item.quantity * item.unitPrice;
  }
  
 
  return (
    <footer className="fixed bottom-0 left-0 right-0 w-screen m-0 p-0 bg-black text-gray-200">
      <div className="flex justify-between items-center px-5 py-5">
        <h1 className="text-xl flex justify-between gap-4">
          {totalQuantity === 0 ? ("") : (
            <div className="flex gap-4 items-center">
              <span>
                {totalQuantity} {totalQuantity === 1 ? 'Pizza' : 'Pizzas'}
              </span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
          )}
        </h1>
        <Link to="/cart" className="text-xl text-white hover:underline">
          Open cart →
        </Link>
      </div>
    </footer>
  );
}

export default Footer;
