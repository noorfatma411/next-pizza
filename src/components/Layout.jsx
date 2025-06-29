import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

function Layout() {
    return (
        <div className="min-h-screen pb-28">
            <Header />
            <main className="px-4 py-10 mt-24">
                <Outlet />
            </main>
                <Footer /> 
        </div>
    );
}

export default Layout;
