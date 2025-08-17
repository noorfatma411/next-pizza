import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from 'react-redux';
import { setSearchItem } from '../redux/cartSlice'; 
import { Link } from 'react-router-dom';

function Header() {
    const [darkMode, setDarkMode] = useState(false);
    const dispatch = useDispatch();

    const searchItem = useSelector((state) => state.cart.searchItem);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme === "dark") {
            setDarkMode(true);
            document.documentElement.classList.add("dark");
        }
    }, []);

    const toggleTheme = () => {
        if (!darkMode) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
            setDarkMode(true);
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
            setDarkMode(false);
        }
    };

    const handleChange = (e) => {
        dispatch(setSearchItem(e.target.value)); 
    };
    console.log(searchItem);

    return (
        <header className="fixed top-0 left-0 right-0 w-screen m-0 p-0 bg-yellow-400 dark:bg-gray-900 text-white dark:text-white z-50">
            <div className="flex justify-between items-center px-5 py-5">
                <div className="flex justify-between items-center space-x-4">
                    <h1 className="text-xl text-black dark:text-yellow-400">React Pizza</h1>
                    <button
                        onClick={toggleTheme}
                        className='text-2xl text-black dark:text-yellow-400'
                    >
                        <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
                    </button>
                </div>
                <div>
                    <input
                        className='rounded-full px-4 py-2 text-gray-600 bg-yellow-100 transition-all duration-300 ease-in-out w-60 focus:w-80 border:none shadow-md border-amber-200'
                        type="text"
                        value={searchItem} 
                        onChange={handleChange}
                        placeholder='Search order #'
                    />
                </div>
                <div>
                    <Link to="/login" className='rounded-full px-6 py-2 m-3 text-gray-600 hover:bg-amber-200 bg-yellow-100'>Login</Link>
                </div>
            </div>
        </header>
    );
}

export default Header;
