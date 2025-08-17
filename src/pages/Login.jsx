import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { login } from "../redux/authSlice";

function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch(); 
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [showLoginPassword, setShowLoginPassword] = useState(false);
    const [showSignupPassword, setShowSignupPassword] = useState(false);
    const [showSignupConfirmPassword, setShowSignupConfirmPassword] = useState(false);

    const {
        register: registerLogin,
        handleSubmit: handleLoginSubmit,
        formState: { errors: loginErrors },
        reset: resetLogin
    } = useForm();

    const {
        register: registerSignup,
        handleSubmit: handleSignupSubmit,
        formState: { errors: signupErrors },
        watch,
        reset: resetSignup
    } = useForm();

    const onLogin = (data) => {
        const storedData = JSON.parse(localStorage.getItem('signUpData'));

        if (storedData && data.email === storedData.email && data.password === storedData.password) {
            toast.success('Login successful! Redirecting...');
            setLoading(true);

            dispatch(login());

            resetLogin();
            setTimeout(() => {
                setLoading(false);
                navigate('/menu');
            }, 1000);
        } else {
            toast.error('Invalid login credentials');
        }
    };

    const onSignup = (data) => {
        localStorage.setItem('signUpData', JSON.stringify({ email: data.email, password: data.password }));
        toast.success('Signup successful! Login now...');
        setLoading(true);
        resetSignup();
        setTimeout(() => {
            setLoading(false);
            setIsLogin(true);
        }, 1500);
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md transition-all duration-300">
                <div className="flex mb-6 border-b border-gray-200">
                    <button
                        className={`flex-1 py-3 text-lg font-semibold transition-all duration-200 ${isLogin ? 'border-b-4 border-yellow-400 text-yellow-500' : 'text-gray-500 hover:text-yellow-500'}`}
                        onClick={() => setIsLogin(true)}
                    >
                        Login
                    </button>
                    <button
                        className={`flex-1 py-3 text-lg font-semibold transition-all duration-200 ${!isLogin ? 'border-b-4 border-yellow-400 text-yellow-500' : 'text-gray-500 hover:text-yellow-500'}`}
                        onClick={() => setIsLogin(false)}
                    >
                        Sign Up
                    </button>
                </div>

                {isLogin ? (
                    <form key="login-form" className="flex flex-col gap-4" onSubmit={handleLoginSubmit(onLogin)}>
                        <h2 className="text-2xl font-bold text-gray-700 text-center mb-2">Welcome Back!</h2>

                        <input
                            type="email"
                            placeholder="Email"
                            {...registerLogin('email', { required: 'Email is required' })}
                            className="w-full text-sm border border-gray-300 rounded-lg px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition"
                        />
                        {loginErrors.email && <p className="text-red-500 text-xs mt-1 ml-1">{loginErrors.email.message}</p>}

                        <div className="relative">
                            <input
                                type={showLoginPassword ? 'text' : 'password'}
                                placeholder="Password"
                                {...registerLogin('password', { required: 'Password is required' })}
                                className="w-full text-sm border border-gray-300 rounded-lg px-4 py-3 pr-10 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition"
                            />
                            <span
                                onClick={() => setShowLoginPassword(!showLoginPassword)}
                                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 cursor-pointer text-sm"
                            >
                                {showLoginPassword ? 'Hide' : 'Show'}
                            </span>
                        </div>
                        {loginErrors.password && <p className="text-red-500 text-xs mt-1 ml-1">{loginErrors.password.message}</p>}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-yellow-400 text-white py-3 rounded-lg font-semibold hover:bg-yellow-500 transition disabled:opacity-50"
                        >
                            {loading ? 'Logging in...' : 'Login'}
                        </button>

                        <p className="text-sm mt-4 text-center">
                            Not a Member?{' '}
                            <button className="text-yellow-500 hover:underline" onClick={() => setIsLogin(false)}>
                                Sign Up
                            </button>
                        </p>
                    </form>
                ) : (
                    <form key="signup-form" className="flex flex-col gap-4" onSubmit={handleSignupSubmit(onSignup)}>
                        <h2 className="text-2xl font-bold text-gray-700 text-center mb-2">Create Account</h2>

                        <input
                            type="email"
                            placeholder="Email"
                            {...registerSignup('email', { required: 'Email is required' })}
                            className="w-full text-sm border border-gray-300 rounded-lg px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition"
                        />
                        {signupErrors.email && <p className="text-red-500 text-xs mt-1 ml-1">{signupErrors.email.message}</p>}

                        <div className="relative">
                            <input
                                type={showSignupPassword ? 'text' : 'password'}
                                placeholder="Password"
                                {...registerSignup('password', { required: 'Password is required' })}
                                className="w-full text-sm border border-gray-300 rounded-lg px-4 py-3 pr-10 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition"
                            />
                            <span
                                onClick={() => setShowSignupPassword(!showSignupPassword)}
                                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 cursor-pointer text-sm"
                            >
                                {showSignupPassword ? 'Hide' : 'Show'}
                            </span>
                        </div>
                        {signupErrors.password && <p className="text-red-500 text-xs mt-1 ml-1">{signupErrors.password.message}</p>}

                        <div className="relative">
                            <input
                                type={showSignupConfirmPassword ? 'text' : 'password'}
                                placeholder="Confirm Password"
                                {...registerSignup('confirmPassword', {
                                    required: 'Confirm your password',
                                    validate: (value) => value === watch('password') || 'Passwords do not match'
                                })}
                                className="w-full text-sm border border-gray-300 rounded-lg px-4 py-3 pr-10 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition"
                            />
                            <span
                                onClick={() => setShowSignupConfirmPassword(!showSignupConfirmPassword)}
                                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 cursor-pointer text-sm"
                            >
                                {showSignupConfirmPassword ? 'Hide' : 'Show'}
                            </span>
                        </div>
                        {signupErrors.confirmPassword && (
                            <p className="text-red-500 text-xs mt-1 ml-1">{signupErrors.confirmPassword.message}</p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-yellow-400 text-white py-3 rounded-lg font-semibold hover:bg-yellow-500 transition disabled:opacity-50"
                        >
                            {loading ? 'Signing up...' : 'Sign Up'}
                        </button>

                        <p className="text-sm mt-4 text-center">
                            Already a Member?{' '}
                            <button className="text-yellow-500 hover:underline" onClick={() => setIsLogin(true)}>
                                Login
                            </button>
                        </p>
                    </form>
                )}
                <ToastContainer position="top-center" autoClose={2000} />
            </div>
        </div>
    );
}

export default Login;
