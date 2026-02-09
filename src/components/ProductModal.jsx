import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const ProductModal = ({ product, onClose }) => {
    const { addToCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    if (!product) return null;

    const handleAddToCart = (e) => {
        e.stopPropagation();
        if (!user) {
            toast.error("Please login to add items to your cart");
            navigate('/login');
            return;
        }
        addToCart(product);
        toast.success(`Added ${product.name} to cart!`);
    };

    const handleBuyNow = (e) => {
        e.stopPropagation();
        if (!user) {
            toast.error("Please login to purchase");
            navigate('/login');
            return;
        }
        addToCart(product);
        navigate('/cart');
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl flex flex-col md:flex-row relative"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white text-bakery-900 z-10 transition-colors"
                    >
                        <X size={24} />
                    </button>

                    <div className="w-full md:w-1/2 h-64 md:h-auto bg-bakery-50">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
                        <div className="mb-4">
                            <span className="text-sm font-bold text-accent-600 uppercase tracking-wider">{product.category}</span>
                            <h2 className="text-3xl md:text-4xl font-serif font-bold text-bakery-900 mt-2">{product.name}</h2>
                            <p className="text-2xl font-bold text-bakery-900 mt-2">₹{product.price.toFixed(2)}</p>
                        </div>

                        <div className="mb-8 flex-grow">
                            <p className="text-bakery-600 leading-relaxed text-lg">{product.description}</p>
                            <div className="mt-6 space-y-2">
                                <div className="flex items-center gap-2 text-sm text-bakery-500">
                                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                    In Stock & Fresh
                                </div>
                                <div className="flex items-center gap-2 text-sm text-bakery-500">
                                    <div className="w-2 h-2 rounded-full bg-accent-500"></div>
                                    Organic Ingredients
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-4 mt-auto">
                            <button
                                onClick={handleAddToCart}
                                className="w-full py-4 bg-white border-2 border-bakery-200 hover:border-accent-500 text-bakery-900 hover:text-accent-600 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2"
                            >
                                <ShoppingBag size={20} /> Add to Cart
                            </button>
                            <button
                                onClick={handleBuyNow}
                                className="w-full py-4 bg-accent-600 hover:bg-accent-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] flex items-center justify-center gap-2"
                            >
                                <CreditCard size={20} /> Buy Now
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ProductModal;
