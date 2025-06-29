import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, increment, decrement } from '../redux/cartSlice';

function MenuItem({ pizza }) {
    const dispatch = useDispatch();
    const quantity = useSelector((state) => state.cart.items[pizza.id]?.quantity || 0);

    return (
        <div className="p-4 rounded-xl shadow flex gap-2 bg-white dark:bg-gray-800">
            <img
                src={pizza.imageUrl}
                alt={pizza.name}
                className="w-24 h-24 object-cover rounded"
            />

            <div className="flex flex-col p-2 justify-between flex-1">
                <div>
                    <h2 className="text-lg font-bold text-gray-800 dark:text-white">{pizza.name}</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-300">{pizza.ingredients.join(', ')}</p>
                </div>

                <div className="flex items-center justify-between mt-2">
                    <span className="text-base font-semibold text-gray-800 dark:text-white">${pizza.unitPrice}</span>

                    {pizza.soldOut ? (
                        <button className="bg-gray-400 text-white px-4 py-1 rounded-full text-sm cursor-not-allowed">
                            Sold Out
                        </button>
                    ) : quantity === 0 ? (
                        <button
                            onClick={() => dispatch(addToCart(pizza))}
                            className="bg-yellow-400 text-gray-800 rounded-full px-4 py-1.5 font-semibold hover:bg-yellow-300 transition text-sm"
                        >
                            ADD TO CART
                        </button>
                    ) : (
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => dispatch(decrement(pizza.id))}
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-yellow-400 text-lg font-bold hover:bg-yellow-300 transition"
                            >
                                −
                            </button>
                            <span className="font-semibold text-gray-800 dark:text-white">{quantity}</span>
                            <button
                                onClick={() => dispatch(increment(pizza.id))}
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-yellow-400 text-lg font-bold hover:bg-yellow-300 transition"
                            >
                                +
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default MenuItem;
