import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { ArrowRight, Star, Truck, ShieldCheck } from 'lucide-react';
import ProductModal from '../components/ProductModal';

const Home = () => {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const featuredProducts = products.slice(0, 3);

    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed transform scale-105"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=2832&auto=format&fit=crop')" }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 backdrop-blur-[1px]"></div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-5xl mx-auto w-full pt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-accent-500 font-bold tracking-[0.2em] uppercase mb-4 md:mb-6 text-xs md:text-lg animate-fade-in-up">Quilon Bakers</h2>
                        <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif font-bold text-white mb-6 md:mb-10 leading-tight drop-shadow-2xl">
                            Taste the Love <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">in Every Crumb</span>
                        </h1>
                        <p className="text-base sm:text-xl md:text-2xl text-gray-200 mb-8 md:mb-12 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md px-2">
                            Handcrafted with organic ingredients and traditional methods. <br className="hidden md:block" /> Experience the warmth of fresh baking delivered to your door.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-md mx-auto sm:max-w-none">
                            <Link
                                to="/shop"
                                className="w-full sm:w-auto px-8 py-4 sm:px-10 sm:py-5 bg-gradient-to-r from-accent-600 to-orange-600 hover:from-accent-500 hover:to-orange-500 text-white rounded-full font-bold text-base sm:text-lg transition-all transform hover:scale-105 shadow-xl shadow-accent-600/30 flex items-center justify-center gap-2 group ring-4 ring-white/10"
                            >
                                Order Now <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                to="/shop"
                                className="w-full sm:w-auto px-8 py-4 sm:px-10 sm:py-5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full font-bold text-base sm:text-lg transition-all hover:scale-105 flex items-center justify-center"
                            >
                                View Menu
                            </Link>
                        </div>
                    </motion.div>
                </div>

                <div className="absolute bottom-6 left-0 right-0 flex justify-center animate-bounce">
                    <span className="text-white/50 text-[10px] sm:text-sm tracking-[0.3em] uppercase">Scroll to Discover</span>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-16 md:py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 md:mb-20">
                        <h2 className="text-xs md:text-sm font-bold text-accent-600 tracking-[0.2em] uppercase mb-2 md:mb-3">Our Favorites</h2>
                        <h3 className="text-3xl md:text-6xl font-serif font-bold text-bakery-900">Fresh from the Oven</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                        {featuredProducts.map((product) => (
                            <div key={product.id} onClick={() => setSelectedProduct(product)} className="group cursor-pointer">
                                <div className="bg-white rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 h-full flex flex-col">
                                    <div className="relative h-64 sm:h-80 overflow-hidden">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                                        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                            <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider rounded-lg border border-white/20">{product.category}</span>
                                        </div>
                                    </div>
                                    <div className="p-6 md:p-8 flex-grow flex flex-col">
                                        <div className="flex justify-between items-start mb-3 md:mb-4">
                                            <h4 className="text-xl md:text-2xl font-serif font-bold text-bakery-900 group-hover:text-accent-600 transition-colors leading-tight">{product.name}</h4>
                                            <span className="text-lg md:text-xl font-bold text-accent-600 bg-accent-50 px-2 py-1 md:px-3 rounded-lg">₹{product.price.toFixed(0)}</span>
                                        </div>
                                        <p className="text-gray-500 line-clamp-2 leading-relaxed mb-4 md:mb-6 text-sm md:text-base flex-grow">{product.description}</p>
                                        <div className="flex items-center text-sm font-bold text-accent-600 group-hover:underline decoration-2 underline-offset-4">
                                            Quick View <ArrowRight size={16} className="ml-1" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12 md:mt-20">
                        <Link to="/shop" className="inline-flex items-center justify-center px-8 py-4 border-2 border-bakery-900 text-bakery-900 font-bold hover:bg-bakery-900 hover:text-white text-lg transition-all rounded-full duration-300">
                            View Full Menu
                        </Link>
                    </div>
                </div>
                <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
            </section>

            {/* Features Section */}
            <section className="py-16 md:py-24 bg-white relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-accent-50 rounded-full blur-[100px] opacity-50"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-orange-50 rounded-full blur-[100px] opacity-50"></div>

                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 text-center relative z-10">
                    {[
                        { icon: Star, title: "Premium Quality", desc: "We use only the finest, locally sourced organic ingredients." },
                        { icon: Truck, title: "Fresh Delivery", desc: "Baked fresh every morning and delivered straight to your home." },
                        { icon: ShieldCheck, title: "Love Guarantee", desc: "Made with passion. If you don't love it, let us know." }
                    ].map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="p-8 md:p-10 rounded-[2rem] bg-white border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-accent-50 to-orange-50 text-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-6 md:mb-8 shadow-inner ring-4 ring-white">
                                <feature.icon size={32} className="md:w-9 md:h-9" />
                            </div>
                            <h3 className="text-xl md:text-2xl font-serif font-bold text-bakery-900 mb-3 md:mb-4">{feature.title}</h3>
                            <p className="text-gray-500 leading-relaxed text-base md:text-lg">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            
        </div>
    );
};

export default Home;
