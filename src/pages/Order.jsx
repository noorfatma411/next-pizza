import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart, setUserName } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';

function Order() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
    const loggedInUser = useSelector((state) => state.auth.user);

    const userName = useSelector((state) => state.cart.userName);
    const cartItems = Object.values(useSelector((state) => state.cart.items));

    const [address, setAddress] = useState('');
    const [locError, setLocError] = useState(null);
    const [loadingLocation, setLoadingLocation] = useState(false);
    const [phone, setPhone] = useState('');
    const [priority, setPriority] = useState(false);

    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
    );


    useEffect(() => {
        if (!isLoggedIn) {
            navigate('/login');
        } else {
            if (loggedInUser?.username && !userName) {
                dispatch(setUserName(loggedInUser.username));
            }
        }
    }, [isLoggedIn, loggedInUser, navigate, dispatch, userName]);

    const handleGetLocation = () => {
        if (!navigator.geolocation) {
            setLocError('Geolocation is not supported by your browser.');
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

                    const addressData = data.address;
                    const city = addressData.city || addressData.town || addressData.village || '';
                    const state = addressData.state || '';
                    const country = addressData.country || '';

                    const formatted = `${city}, ${state}, ${country}`;
                    setAddress(formatted);
                    setLocError(null);
                } catch (error) {
                    setLocError('Failed to fetch address from coordinates.');
                }

                setLoadingLocation(false);
            },
            () => {
                setLocError('Unable to retrieve your location.');
                setLoadingLocation(false);
            }
        );
    };

    const handleOrderNow = () => {
        if (!userName || !phone || !address) {
            alert('Please fill in all fields.');
            return;
        }

        if (cartItems.length === 0) {
            alert('Your cart is empty.');
            return;
        }

        alert(
            `Thanks ${userName}! Your order of $${totalPrice.toFixed(
                2
            )} has been placed.`
        );

        dispatch(clearCart());
        navigate('/');
    };

    return (
        <div className="p-17 max-w-xl mx-auto">
            <h1 className="text-2xl text-gray-800 mb-6">
                Ready to order? Let's go!
            </h1>

            <form className="space-y-4">
                <div>
                    <p className="mb-1 text-gray-600">Name</p>
                    <input
                        value={userName}
                        onChange={(e) => dispatch(setUserName(e.target.value))}
                        type="text"
                        className="w-full border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 focus:outline-none rounded-full px-6 py-2 text-gray-600 bg-yellow-100 transition"
                    />
                </div>

                <div>
                    <p className="mb-1 text-gray-600">Phone Number</p>
                    <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        type="text"
                        className="w-full border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 focus:outline-none rounded-full px-6 py-2 text-gray-600 bg-yellow-100 transition"
                    />
                </div>

                <div>
                    <p className="mb-1 text-gray-600">Address</p>
                    <div className="flex gap-2 items-center">
                        <input
                            type="text"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 focus:outline-none rounded-full px-6 py-2 text-gray-600 bg-yellow-100 transition"
                        />
                        <button
                            type="button"
                            onClick={handleGetLocation}
                            className="bg-yellow-400 text-gray-800 rounded-full px-6 font-semibold hover:bg-yellow-200 transition"
                        >
                            {loadingLocation ? 'Getting...' : 'Get Location'}
                        </button>
                    </div>
                    {locError && (
                        <p className="text-sm text-red-500 mt-1">{locError}</p>
                    )}
                </div>

                <div className="mt-4">
                    <label className="inline-flex items-center gap-2 text-gray-700 text-xl">
                        <input
                            type="checkbox"
                            checked={priority}
                            onChange={() => setPriority(!priority)}
                            className="accent-yellow-400 w-6 h-6"
                        />
                        Want to give your order priority?
                    </label>
                </div>
            </form>

            <div className="p-8 -m-5">
                <button
                    onClick={handleOrderNow}
                    className="bg-yellow-400 text-gray-800 rounded-full px-20 py-2 font-semibold hover:bg-yellow-200 transition"
                >
                    ORDER NOW FROM ${totalPrice.toFixed(2)}
                </button>
            </div>
        </div>
    );
}

export default Order;
