import React from 'react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

function Order() {
    const { userName, setUserName, cart } = useCart();
    const cartItems = Object.values(cart);

    let totalPrice = 0;
    for (const item of cartItems) {
        totalPrice += item.quantity * item.unitPrice;
    }
    
    const [address, setAddress] = useState('');
    const [locError, setLocError] = useState(null);
    const [loadingLocation, setLoadingLocation] = useState(false);
    const [phone, setPhone] = useState("");

    const handleGetLocation = () => {
        if (!navigator.geolocation) {
            setLocError("Geolocation is not supported by your browser.");
            return;
        }

        setLoadingLocation(true);

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;

                try {
                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
                    );
                    const data = await response.json();

                    const address = data.address;
                    const city = address.city || address.town || address.village || "";
                    const state = address.state || "";
                    const country = address.country || "";

                    const formatted = `${city}, ${state}, ${country}`;
                    setAddress(formatted);
                    setLocError(null);
                } catch (error) {
                    setLocError("Failed to fetch address from coordinates.");
                }

                setLoadingLocation(false);
            },
            () => {
                setLocError("Unable to retrieve your location.");
                setLoadingLocation(false);
            }
        );
    };


    return (
        <div className='p-17 max-w-xl mx-auto'>
            <h1 className='text-2xl text-gray-800 mb-6'>Ready to order? Let's go!</h1>
            <form className="space-y-4">
                <div>
                    <p className="mb-1 text-gray-600">First Name</p>
                    <input value={userName}
                       type='text' className='w-full border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 focus:outline-none rounded-full px-6 py-2 text-gray-600 bg-yellow-100 transition' />
                </div>
                <div>
                    <p className="mb-1 text-gray-600">Phone Number</p>
                    <input value={phone}
                        onChange={(e) => setPhone(e.target.value)} type='text' className='w-full border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 focus:outline-none rounded-full px-6 py-2 text-gray-600 bg-yellow-100 transition' />
                </div>
                <div className='flex items-center justify-between mb-1'>
                    <p className="mb-1 text-gray-600">Address</p>
                    <input
                        type='text'
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className='w-full border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 focus:outline-none rounded-full px-6 py-2 text-gray-600 bg-yellow-100 transition' />
                    {locError && <p className="text-sm text-red-500 mt-1">{locError}</p>}
                    <button
                        type='button'
                        onClick={handleGetLocation}
                        className='bg-yellow-400 text-gray-800 rounded-full px-6 font-semibold hover:bg-yellow-200 transition'>
                        {loadingLocation ? "Getting..." : "Get Location"}
                        </button>
                </div>
                <div className="mt-4">
                    <label className="inline-flex items-center gap-2 text-gray-700 text-xl">
                        <input
                            type="checkbox"
                            className="accent-yellow-400 w-6 h-6"
                        />
                        Want to give your order priority?
                    </label>
                </div>
            </form>
            <div className='p-8 -m-5'>
                <button className='bg-yellow-400 text-gray-800 rounded-full px-20 py-2 font-semibold hover:bg-yellow-200 transition'>
                    ORDER NOW FROM ${totalPrice}
                </button>
            </div>
        </div>
    );
}

export default Order;
