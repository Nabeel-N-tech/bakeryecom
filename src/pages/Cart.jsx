import React from 'react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cart, removeFromCart, updateQty, totalPrice, clearCart } = useCart();
    const taxRate = 0.08;
    const shippingCost = totalPrice > 50 ? 0 : 5.99;
    const finalTotal = totalPrice + (totalPrice * taxRate) + shippingCost;

    if (cart.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-6">
                <div className="bg-bakery-100 p-8 rounded-full">
                    <ShoppingBag size={64} className="text-bakery-400" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-bakery-900">Your Basket is Empty</h2>
                <p className="text-bakery-500 max-w-md">Looks like you haven't selected any treats yet. Our oven is warm and waiting!</p>
                <Link to="/shop" className="px-8 py-3 bg-accent-600 text-white rounded-full font-bold hover:bg-accent-700 transition-colors shadow-lg hover:shadow-xl hover:scale-105 transform">
                    Browse Menu
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto py-10 px-4 grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-bakery-200">
                    <h1 className="text-3xl font-serif font-bold text-bakery-900">Your Selection</h1>
                    <button
                        onClick={clearCart}
                        className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors"
                    >
                        Clear Basket
                    </button>
                </div>

                <div className="space-y-4">
                    <AnimatePresence>
                        {cart.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                className="flex gap-6 p-4 bg-white border border-bakery-100 rounded-2xl items-center shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="w-24 h-24 bg-bakery-50 rounded-xl overflow-hidden flex-shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="font-bold text-lg text-bakery-900">{item.name}</h3>
                                            <p className="text-sm text-bakery-500">{item.category}</p>
                                        </div>
                                        <p className="font-serif font-bold text-lg text-accent-600">₹{(item.price * item.qty).toFixed(2)}</p>
                                    </div>
                                    <div className="flex items-center justify-between mt-2">
                                        <div className="flex items-center gap-3 bg-bakery-50 rounded-lg p-1 border border-bakery-200">
                                            <button
                                                onClick={() => updateQty(item.id, -1)}
                                                className="p-1 hover:bg-white rounded-md text-bakery-600 transition-colors disabled:opacity-30"
                                                disabled={item.qty <= 1}
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <span className="text-sm font-bold w-4 text-center text-bakery-900">{item.qty}</span>
                                            <button
                                                onClick={() => updateQty(item.id, 1)}
                                                className="p-1 hover:bg-white rounded-md text-bakery-600 transition-colors"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-bakery-400 hover:text-red-500 transition-colors p-2"
                                            title="Remove item"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            <div className="lg:col-span-1">
                <div className="bg-white border border-bakery-100 rounded-2xl p-8 sticky top-28 shadow-lg">
                    <h2 className="text-xl font-serif font-bold text-bakery-900 mb-6">Order Summary</h2>
                    <div className="space-y-4 mb-6">
                        <div className="flex justify-between text-bakery-600">
                            <span>Subtotal</span>
                            <span className="font-medium">₹{totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-bakery-600">
                            <span>Shipping</span>
                            <span className="font-medium">{shippingCost === 0 ? 'Free' : `₹${shippingCost.toFixed(2)}`}</span>
                        </div>
                        <div className="flex justify-between text-bakery-600">
                            <span>Estimated Tax</span>
                            <span className="font-medium">₹{(totalPrice * taxRate).toFixed(2)}</span>
                        </div>
                        <div className="border-t border-bakery-200 pt-4 flex justify-between items-end">
                            <span className="font-bold text-lg text-bakery-900">Total</span>
                            <span className="font-serif text-2xl font-bold text-accent-600">₹{finalTotal.toFixed(2)}</span>
                        </div>
                    </div>
                    <Link
                        to="/checkout"
                        className="w-full bg-bakery-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-bakery-800 transition-all transform hover:scale-[1.02] shadow-xl"
                    >
                        Proceed to Checkout <ArrowRight size={20} />
                    </Link>
                    <p className="text-xs text-center text-bakery-400 mt-4">Safe & Secure Checkout</p>
                </div>
            </div>
        </div>
    );
};

export default Cart;
