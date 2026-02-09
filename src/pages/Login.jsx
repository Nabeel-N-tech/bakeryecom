import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (login(email, password)) {
            navigate('/');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh]">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-bakery-100"
            >
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-serif font-bold text-bakery-900 mb-2">Welcome Back</h2>
                    <p className="text-bakery-500">Sign in to continue your delicious journey</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-bakery-700 mb-2">Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-bakery-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-200 outline-none transition-all placeholder:text-bakery-300"
                            placeholder="you@example.com"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-bakery-700 mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-bakery-200 focus:border-accent-500 focus:ring-2 focus:ring-accent-200 outline-none transition-all placeholder:text-bakery-300"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 bg-bakery-800 hover:bg-bakery-900 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
                    >
                        Sign In
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-bakery-500">
                    Don't have an account?{' '}
                    <Link to="/register" className="font-bold text-accent-600 hover:underline">
                        Create one
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
