import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
    const { cart, setCart } = useCart();
    const cartItems = Object.values(cart);

    const onIncrement = (id) => {
        setCart((prev) => ({
            ...prev,
            [id]: { ...prev[id], quantity: prev[id].quantity + 1 },
        }));
    };

    const onDecrement = (id) => {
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

    const handleClearData = () => {
        setCart({});
    }

    const onDelete = (id) => {
        setCart((prev) => {
            const newCart = { ...prev };
            delete newCart[id];
            return newCart;
        });
    };

    return (
        <div className='p-15 max-w-xl mx-auto'>
            <div className='text-green-700 text-xl font-semibold'>
                <Link to="/menu">← back to menu</Link>
            </div>

            <h1 className='text-2xl font-bold text-gray-700 p-2'>Your cart,</h1>

            <ul>
                {cartItems.map((item) => (
                    <li key={item.id} className="p-2 border-b border-gray-200">
                        <div className="flex justify-between">
                            <div className="flex justify-between gap-4 font-semibold text-gray-700">
                                <span>{item.quantity}x</span>
                                <span>{item.name}</span>
                            </div>
                            <div className='flex justify-evenly gap-3'>
                                <span> ${item.quantity * item.unitPrice}</span>
                                <button onClick={() => onDecrement(item.id)} className="w-8 h-8 rounded-full bg-yellow-400">-</button>
                                <span className='font-semibold'>{item.quantity}</span>
                                <button onClick={() => onIncrement(item.id)} className="w-8 h-8 rounded-full bg-yellow-400">+</button>
                                <button onClick={() => onDelete(item.id)} className="bg-yellow-400 px-3 py-1 rounded-full">Delete</button>
                            </div>
                        </div>
                    </li>
                ))} 
                <div className='flex justify-between p-8'>
                    <Link to="/order" className='bg-yellow-400 text-gray-800 rounded-full px-8 py-2 font-semibold hover:bg-yellow-200 transition'>Order Pizza</Link>
                    <button onClick={handleClearData} className='bg-gray-400 text-gray-800 rounded-full px-8 py-2 font-semibold hover:bg-gray-300 transition'>Clear Cart</button>
                </div>
            </ul>
            
        </div>
    );
}

export default Cart;
