import React, { createContext, useContext, useState } from 'react';
import { useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState({});
    const [searchItem, setSearchItem] = useState("");
    const [userName, setUserName] = useState(() => {
        return localStorage.getItem("userName") || "";
    });

    useEffect(() => {
        localStorage.setItem("userName", userName);
    }, [userName])

    return (
        <CartContext.Provider value={{ cart, setCart, userName, setUserName, searchItem, setSearchItem }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
