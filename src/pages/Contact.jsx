import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Twitter } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        toast.custom((t) => (
            <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-white shadow-xl rounded-xl p-4 flex items-center gap-3 border border-gray-100`}>
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <Send size={16} />
                </div>
                <div>
                    <p className="font-bold text-gray-800">Message Sent!</p>
                    <p className="text-sm text-gray-500">We'll get back to you shortly.</p>
                </div>
            </div>
        ));
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="min-h-screen pt-24 pb-12 bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">

                {/* Visual / Info Side */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col justify-center space-y-8"
                >
                    <div>
                        <h2 className="text-accent-600 font-bold tracking-[0.2em] uppercase text-sm mb-4">Get in Touch</h2>
                        <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-6 leading-tight">We'd Love to Hear <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-600 to-orange-500">From You</span></h1>
                        <p className="text-lg text-gray-500 leading-relaxed max-w-md">
                            Have a question about our menu, special orders, or just want to say hello? Drop us a line!
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center gap-5 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center shrink-0">
                                <Phone size={24} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Call Us</p>
                                <p className="text-xl font-bold text-gray-900">+91 98765 43210</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-5 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-accent-50 text-accent-600 rounded-full flex items-center justify-center shrink-0">
                                <Mail size={24} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Email Us</p>
                                <p className="text-xl font-bold text-gray-900">hello@quilonbakers.com</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-5 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Visit Us</p>
                                <p className="text-lg font-bold text-gray-900 leading-tight">Main Street, Kollam, Kerala</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                        {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                            <button key={idx} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-900 hover:border-gray-900 transition-all">
                                <Icon size={18} />
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Form Side */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-gray-200/50 border border-gray-100 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-accent-50 rounded-full blur-[80px] opacity-60 pointer-events-none"></div>

                    <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 ml-1">Your Name</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-accent-500 focus:bg-white focus:ring-4 focus:ring-accent-500/10 transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-accent-500 focus:bg-white focus:ring-4 focus:ring-accent-500/10 transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
                            <textarea
                                required
                                rows="4"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-accent-500 focus:bg-white focus:ring-4 focus:ring-accent-500/10 transition-all resize-none"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-5 bg-gray-900 text-white font-bold rounded-xl shadow-lg hover:bg-accent-600 hover:shadow-accent-600/30 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group"
                        >
                            Send Message <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
