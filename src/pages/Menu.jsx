import React from 'react';
import jsonData from '../data/data.json';
import MenuItem from './MenuItem';
import { useCart } from '../context/CartContext';

function Menu() {
  const { cart, setCart, searchItem } = useCart();

  const pizzas = jsonData.data;

  const filteredPizzas = pizzas.filter((pizza) =>
    pizza.name.toLowerCase().includes(searchItem.toLowerCase())
  );

  const handleAddToCart = (pizza) => {
    setCart((prev) => ({
      ...prev,
      [pizza.id]: { ...pizza, quantity: 1 },
    }));
  };

  const handleIncrement = (id) => {
    setCart((prev) => ({
      ...prev,
      [id]: { ...prev[id], quantity: prev[id].quantity + 1 },
    }));
  };

  const handleDecrement = (id) => {
    setCart((prev) => {
      const newQty = prev[id].quantity - 1;
      if (newQty <= 0) {
        const newCart = { ...prev };
        delete newCart[id];
        return newCart;
      }
      return {
        ...prev,
        [id]: { ...prev[id], quantity: newQty },
      };
    });
  };

  return (
    <div className="flex gap-4 p-15 ">
      <div className="w-full grid gap-4">
        {filteredPizzas.map((pizza) => (
          <MenuItem
            key={pizza.id}
            pizza={pizza}
            quantity={cart[pizza.id]?.quantity || 0}
            onAddToCart={() => handleAddToCart(pizza)}
            onIncrement={() => handleIncrement(pizza.id)}
            onDecrement={() => handleDecrement(pizza.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default Menu;
