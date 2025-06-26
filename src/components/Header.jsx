import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { useCart } from '../context/CartContext';

function Header() {
    const { setSearchItem } = useCart();
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme === "dark") {
            setDarkMode(true);
            document.documentElement.classList.add("dark");
        }
    }, []);

    const toggleTheme = () => {
        const isDark = !darkMode;
        setDarkMode(isDark);
        localStorage.setItem("theme", isDark ? "dark" : "light");
        document.documentElement.classList.toggle("dark", isDark);
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 w-full bg-yellow-400 dark:bg-gray-900 text-white shadow-md">
            <div className="flex justify-between items-center px-5 py-4">
                <div className="flex items-center space-x-4">
                    <h1 className="text-xl font-bold text-black dark:text-yellow-400">React Pizza</h1>
                    <button onClick={toggleTheme} className="text-2xl text-black dark:text-yellow-400">
                        <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
                    </button>
                </div>

                <div>
                    <input
                        className="rounded-full px-4 py-2 text-gray-600 bg-yellow-100 focus:bg-white transition-all duration-300 ease-in-out w-60 focus:w-80 border-none shadow-md"
                        type="text"
                        onChange={(e) => setSearchItem(e.target.value)}
                        placeholder="Search pizza..."
                    />
                </div>
            </div>
        </header>
    );
}

export default Header;
