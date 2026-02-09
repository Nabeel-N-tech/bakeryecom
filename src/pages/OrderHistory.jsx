import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Package, Clock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const OrderHistory = () => {
    const { orders, user } = useAuth();

    if (!user) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-serif text-bakery-800 mb-4">Please log in to view your orders.</h2>
                <Link to="/login" className="px-6 py-2 bg-accent-500 text-white rounded-full hover:bg-accent-600 transition">Login</Link>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="text-center py-20">
                <Package size={64} className="mx-auto text-bakery-300 mb-6" />
                <h2 className="text-3xl font-serif font-bold text-bakery-900 mb-2">No past orders</h2>
                <p className="text-bakery-500 mb-8">You haven't ordered anything yet. Time to treat yourself?</p>
                <Link to="/shop" className="px-8 py-3 bg-bakery-800 text-white rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                    Browse Menu
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-10">
            <h1 className="text-4xl font-serif font-bold text-bakery-900 mb-8">Your Order History</h1>

            <div className="space-y-6">
                {orders.map((order, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white p-6 rounded-2xl shadow-sm border border-bakery-100 hover:shadow-md transition-shadow"
                    >
                        <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 pb-4 border-b border-bakery-50">
                            <div>
                                <p className="text-sm text-bakery-400 font-medium">Order #{Math.floor(Math.random() * 100000)}</p>
                                <p className="text-xs text-bakery-300">{new Date().toLocaleDateString()}</p>
                            </div>
                            <div className="flex items-center gap-2 mt-2 md:mt-0">
                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                    <CheckCircle size={12} /> Paid
                                </span>
                                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                    <Clock size={12} /> Processing
                                </span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {order.items.map((item, i) => (
                                <div key={i} className="flex justify-between items-center text-sm text-bakery-700">
                                    <span className="flex items-center gap-2">
                                        <span className="font-bold text-bakery-400">{item.qty}x</span>
                                        {item.name}
                                    </span>
                                    <span className="font-semibold">${(item.price * item.qty).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 pt-4 border-t border-bakery-100 flex justify-between items-center">
                            <span className="font-serif text-lg font-bold text-bakery-900">Total</span>
                            <span className="font-serif text-xl font-bold text-accent-600">${order.total.toFixed(2)}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default OrderHistory;
