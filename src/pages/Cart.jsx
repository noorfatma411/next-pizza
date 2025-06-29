import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, removeFromCart, clearCart } from '../redux/cartSlice';

function Cart() {
    const cart = useSelector((state) => state.cart.items); // ✅ FIXED
    const dispatch = useDispatch();
    const cartItems = Object.values(cart);

    const handleIncrement = (id) => dispatch(increment(id));
    const handleDecrement = (id) => dispatch(decrement(id));
    const handleDelete = (id) => dispatch(removeFromCart(id));
    const handleClearCart = () => dispatch(clearCart());

    return (
        <div className="p-15 max-w-xl mx-auto">
            <div className="text-green-700 text-xl font-semibold">
                <Link to="/menu">← back to menu</Link>
            </div>

            <h1 className="text-2xl font-bold text-gray-700 p-2">Your cart</h1>

            <ul>
                {cartItems.map((item) => (
                    <li key={item.id} className="p-2 border-b border-gray-200">
                        <div className="flex justify-between">
                            <div className="flex justify-between gap-4 font-semibold text-gray-700">
                                <span>{item.quantity}x</span>
                                <span>{item.name}</span>
                            </div>
                            <div className="flex justify-evenly gap-3 items-center">
                                <span>${(item.quantity * item.unitPrice).toFixed(2)}</span>
                                <button onClick={() => handleDecrement(item.id)} className="w-8 h-8 rounded-full bg-yellow-400">-</button>
                                <span className="font-semibold">{item.quantity}</span>
                                <button onClick={() => handleIncrement(item.id)} className="w-8 h-8 rounded-full bg-yellow-400">+</button>
                                <button onClick={() => handleDelete(item.id)} className="bg-yellow-400 px-3 py-1 rounded-full">Delete</button>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>

            {cartItems.length > 0 && (
                <div className="flex justify-between p-8">
                    <Link
                        to="/order"
                        state={{ cartItems }}
                        className="bg-yellow-400 text-gray-800 rounded-full px-8 py-2 font-semibold hover:bg-yellow-200 transition"
                    >
                        Order Pizza
                    </Link>
                    <button
                        onClick={handleClearCart}
                        className="bg-gray-400 text-gray-800 rounded-full px-8 py-2 font-semibold hover:bg-gray-300 transition"
                    >
                        Clear Cart
                    </button>
                </div>
            )}
        </div>
    );
}

export default Cart;
