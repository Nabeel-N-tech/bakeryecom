import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { CheckCircle, Loader, CreditCard, Truck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { cart, totalPrice, clearCart } = useCart();
    const { user, addOrder } = useAuth();
    const [isProcessing, setIsProcessing] = useState(false);
    const [step, setStep] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState('card');
    const navigate = useNavigate();

    const taxRate = 0.08;
    const shippingCost = totalPrice > 50 ? 0 : 5.99;
    const finalTotal = totalPrice + (totalPrice * taxRate) + shippingCost;

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        const newOrder = {
            id: Date.now(),
            date: new Date().toISOString(),
            items: cart,
            total: finalTotal,
            status: 'Processing',
            paymentMethod
        };

        addOrder(newOrder);
        clearCart();
        setIsProcessing(false);
        toast.success("Order placed successfully! Freshness is on the way.");
        navigate('/orders');
    };

    if (cart.length === 0) {
        navigate('/shop');
        return null;
    }

    return (
        <div className="max-w-4xl mx-auto py-10 px-4">
            <h1 className="text-4xl font-serif font-bold text-bakery-900 mb-8 text-center">Checkout</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column: Form & Payment */}
                <div className="md:col-span-2 space-y-8">

                    {/* Step 1: Delivery Details */}
                    <div className="bg-white p-6 rounded-2xl border border-bakery-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-8 rounded-full bg-bakery-900 text-white flex items-center justify-center font-bold">1</div>
                            <h2 className="text-xl font-bold text-bakery-900">Delivery Details</h2>
                        </div>
                        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" placeholder="First Name" className="px-4 py-3 rounded-xl border border-bakery-200 focus:border-accent-500 outline-none w-full" defaultValue={user?.name?.split(' ')[0]} required />
                            <input type="text" placeholder="Last Name" className="px-4 py-3 rounded-xl border border-bakery-200 focus:border-accent-500 outline-none w-full" defaultValue={user?.name?.split(' ')[1]} required />
                            <input type="email" placeholder="Email Address" className="px-4 py-3 rounded-xl border border-bakery-200 focus:border-accent-500 outline-none w-full md:col-span-2" defaultValue={user?.email} required />
                            <input type="text" placeholder="Street Address" className="px-4 py-3 rounded-xl border border-bakery-200 focus:border-accent-500 outline-none w-full md:col-span-2" required />
                            <input type="text" placeholder="City" className="px-4 py-3 rounded-xl border border-bakery-200 focus:border-accent-500 outline-none w-full" required />
                            <input type="text" placeholder="Postal Code" className="px-4 py-3 rounded-xl border border-bakery-200 focus:border-accent-500 outline-none w-full" required />
                        </form>
                    </div>

                    {/* Step 2: Payment Method */}
                    <div className="bg-white p-6 rounded-2xl border border-bakery-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-8 rounded-full bg-bakery-900 text-white flex items-center justify-center font-bold">2</div>
                            <h2 className="text-xl font-bold text-bakery-900">Payment Method</h2>
                        </div>

                        {/* Payment Tabs */}
                        <div className="flex gap-4 mb-6">
                            <button
                                onClick={() => setPaymentMethod('card')}
                                className={`flex-1 py-3 px-4 rounded-xl border flex items-center justify-center gap-2 font-medium transition-all ${paymentMethod === 'card' ? 'border-accent-500 bg-accent-50 text-accent-700' : 'border-bakery-200 hover:bg-bakery-50'}`}
                            >
                                <CreditCard size={20} /> Card
                            </button>
                            <button
                                onClick={() => setPaymentMethod('cod')}
                                className={`flex-1 py-3 px-4 rounded-xl border flex items-center justify-center gap-2 font-medium transition-all ${paymentMethod === 'cod' ? 'border-accent-500 bg-accent-50 text-accent-700' : 'border-bakery-200 hover:bg-bakery-50'}`}
                            >
                                <Truck size={20} /> Cash on Delivery
                            </button>
                        </div>

                        {paymentMethod === 'card' && (
                            <div className="space-y-4 animate-fadeIn">
                                <div className="p-4 bg-bakery-50 rounded-xl border border-bakery-200">
                                    <p className="text-sm text-bakery-500 mb-2">Card validation mocked for demo</p>
                                    <div className="flex gap-2">
                                        <div className="w-8 h-5 bg-gray-300 rounded"></div>
                                        <div className="w-8 h-5 bg-gray-300 rounded"></div>
                                        <div className="w-8 h-5 bg-gray-300 rounded"></div>
                                    </div>
                                </div>
                                <input type="text" placeholder="Card Number" className="w-full px-4 py-3 rounded-xl border border-bakery-200 focus:border-accent-500 outline-none" />
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl border border-bakery-200 focus:border-accent-500 outline-none" />
                                    <input type="text" placeholder="CVC" className="w-full px-4 py-3 rounded-xl border border-bakery-200 focus:border-accent-500 outline-none" />
                                </div>
                            </div>
                        )}

                        {paymentMethod === 'cod' && (
                            <div className="p-4 bg-accent-50 text-accent-800 rounded-xl animate-fadeIn">
                                <p>Pay safely with cash upon delivery. Please have the exact amount ready if possible.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Order Summary */}
                <div className="md:col-span-1">
                    <div className="bg-white p-6 rounded-2xl border border-bakery-100 shadow-lg sticky top-24">
                        <h3 className="text-lg font-bold text-bakery-900 mb-4">Your Order</h3>
                        <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                            {cart.map(item => (
                                <div key={item.id} className="flex justify-between text-sm">
                                    <span className="text-bakery-600"><span className="font-bold text-bakery-900">{item.qty}x</span> {item.name}</span>
                                    <span className="font-medium text-bakery-900">₹{(item.price * item.qty).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-2 border-t border-bakery-100 pt-4 mb-6">
                            <div className="flex justify-between text-bakery-500 text-sm">
                                <span>Subtotal</span>
                                <span>₹{totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-bakery-500 text-sm">
                                <span>Shipping</span>
                                <span>{shippingCost === 0 ? 'Free' : `₹${shippingCost.toFixed(2)}`}</span>
                            </div>
                            <div className="flex justify-between text-bakery-500 text-sm">
                                <span>Est. Tax</span>
                                <span>₹{(totalPrice * taxRate).toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-end border-t border-bakery-200 pt-4 mb-6">
                            <span className="font-bold text-bakery-900">Total</span>
                            <span className="text-2xl font-serif font-bold text-accent-600">₹{finalTotal.toFixed(2)}</span>
                        </div>

                        <button
                            onClick={handlePlaceOrder}
                            disabled={isProcessing}
                            className="w-full py-4 bg-bakery-900 text-white rounded-xl font-bold shadow-xl hover:bg-bakery-800 transition-all transform active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2"
                        >
                            {isProcessing ? <Loader className="animate-spin" /> : <CheckCircle />}
                            Confirm Order
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
