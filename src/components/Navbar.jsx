import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, User, LogOut, Search, ArrowRight, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { totalItems } = useCart();
    const { user, logout } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Menu', path: '/shop' },
        { name: 'Contact', path: '/contact' },
    ];

    if (user) {
        navLinks.push({ name: 'My Orders', path: '/orders' });
    }

    const isTransparent = !isScrolled && location.pathname === '/' && !isMobileMenuOpen;

    return (
        <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${isTransparent ? 'bg-transparent py-5' : 'bg-white/90 backdrop-blur-xl shadow-md border-b border-gray-100 py-3'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 bg-gradient-to-br from-accent-600 to-accent-500 rounded-xl flex items-center justify-center text-white font-serif font-bold text-xl shadow-lg shadow-accent-500/30 group-hover:scale-105 transition-transform border border-white/10">Q</div>
                    <span className={`font-serif text-2xl font-bold tracking-tight ${isTransparent ? 'text-white drop-shadow-md' : 'text-bakery-900'}`}>Quilon</span>
                </Link>

                {/* Desktop Nav */}
                <div className={`hidden md:flex items-center gap-2 px-2 py-1.5 rounded-full border ${isTransparent ? 'bg-white/5 border-white/10 backdrop-blur-sm' : 'bg-gray-100/50 border-gray-200'}`}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isTransparent
                                ? 'text-white/90 hover:text-white hover:bg-white/10'
                                : 'text-bakery-600 hover:text-accent-600 hover:bg-white shadow-sm'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Right Actions */}
                <div className="hidden md:flex items-center gap-5">
                    {user && (
                        <Link to="/cart" className="relative group p-2 rounded-full hover:bg-white/10 transition-colors">
                            <ShoppingBag className={`w-6 h-6 transition-colors ${isTransparent ? 'text-white/90 group-hover:text-white' : 'text-bakery-700 group-hover:text-accent-500'}`} />
                            {totalItems > 0 && (
                                <span className="absolute top-0 right-0 bg-accent-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md border-2 border-white">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                    )}

                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className={`text-sm font-medium ${isTransparent ? 'text-white' : 'text-bakery-700'}`}>Hi, {user.name}</span>
                            <button onClick={logout} className={`p-2 rounded-full transition-colors backdrop-blur-md ${isTransparent ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-gray-100 hover:bg-gray-200 text-bakery-700'}`} title="Logout">
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login" className={`font-medium text-sm transition-colors ${isTransparent ? 'text-white/90 hover:text-white' : 'text-bakery-600 hover:text-accent-600'}`}>
                                Login
                            </Link>
                            <Link to="/register" className="px-6 py-2.5 bg-gradient-to-r from-accent-600 to-orange-500 text-white text-sm font-bold rounded-full shadow-lg shadow-accent-500/30 hover:shadow-accent-500/50 hover:scale-105 transition-all duration-300 border border-white/10">
                                Get Started
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button - Optimized visibility */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className={`md:hidden p-2 rounded-lg transition-colors ${isTransparent ? 'text-white hover:bg-white/10' : 'text-bakery-900 hover:bg-gray-100'}`}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl shadow-2xl border-t border-gray-100 overflow-hidden md:hidden rounded-b-3xl"
                    >
                        <div className="flex flex-col p-6 space-y-6">

                            {/* Navigation Links */}
                            <div className="space-y-2">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest px-4">Menu</span>
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 active:scale-95 transition-all group"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center group-hover:bg-accent-600 group-hover:text-white transition-colors shadow-sm">
                                            {link.name === 'Home' ? <div className="w-5 h-5 border-2 border-current rounded-sm" /> : link.name === 'Contact' ? <Phone size={20} /> : <Search size={20} />}
                                        </div>
                                        <span className="text-lg font-bold text-gray-800 group-hover:text-accent-600 transition-colors">{link.name}</span>
                                        <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-accent-600">
                                            <ArrowRight size={20} />
                                        </div>
                                    </Link>
                                ))}
                            </div>

                            {/* Cart Section */}
                            {user && (
                                <Link
                                    to="/cart"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl shadow-lg shadow-gray-900/20 active:scale-95 transition-transform"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                            <ShoppingBag size={20} className="text-white" />
                                        </div>
                                        <span className="font-bold text-lg">My Cart</span>
                                    </div>
                                    <span className="bg-accent-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-sm border border-white/10">{totalItems} Items</span>
                                </Link>
                            )}

                            <hr className="border-gray-100" />

                            {/* Auth / User Section */}
                            {user ? (
                                <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-500 to-orange-500 text-white flex items-center justify-center font-bold text-xl shadow-md">
                                            {user.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Welcome back,</p>
                                            <p className="font-bold text-gray-900 text-lg">{user.name}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                                        className="w-full flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 text-red-500 font-bold rounded-xl hover:bg-red-50 hover:border-red-100 transition-all shadow-sm"
                                    >
                                        <LogOut size={18} /> Sign Out
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Account</span>
                                    <div className="grid grid-cols-1 gap-3">
                                        <Link
                                            to="/login"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="w-full text-center py-4 rounded-2xl border-2 border-gray-100 text-gray-700 font-bold hover:border-accent-600 hover:text-accent-600 hover:bg-accent-50 transition-all"
                                        >
                                            Log In
                                        </Link>
                                        <Link
                                            to="/register"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="w-full text-center py-4 rounded-2xl bg-gradient-to-r from-accent-600 to-orange-600 text-white font-bold shadow-xl shadow-accent-600/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
                                        >
                                            Get Started <ArrowRight size={18} />
                                        </Link>
                                    </div>
                                </div>
                            )}

                            {/* Simple Promo */}
                            <div className="text-center pb-2">
                                <p className="text-xs text-gray-400 font-medium tracking-wide">Freshly Baked with ❤️ in Kerala</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
