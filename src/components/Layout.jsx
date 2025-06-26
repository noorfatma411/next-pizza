import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { useCart } from '../context/CartContext';

function Layout() {
    const { cart, setSearchItem } = useCart();
    const cartItems = Object.values(cart);

    return (
        <div className="min-h-screen pb-28">
            <Header setSearchItem={setSearchItem} />
            <main className="px-4 py-10">
                <Outlet />
            </main>
            {cartItems.length > 0 && <Footer cartItems={cartItems} />}
        </div>
    );
}

export default Layout;
