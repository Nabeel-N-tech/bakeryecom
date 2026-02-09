import React, { useState } from 'react';
import { products } from '../data/products';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import ProductModal from '../components/ProductModal';

const Shop = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const { addToCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [selectedProduct, setSelectedProduct] = useState(null);

    const categories = ['All', ...new Set(products.map(p => p.category))];

    const filteredProducts = products.filter(product => {
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const handleAddToCart = (e, product) => {
        e.stopPropagation();
        if (!user) {
            toast.error("Please login to add items to your cart", {
                icon: '🔒'
            });
            setTimeout(() => navigate('/login'), 1500);
            return;
        }
        addToCart(product);
        toast.success(`Added ${product.name} to cart!`);
    };

    return (
        <div className="pb-20">
            {/* Header */}
            <div className="bg-bakery-100 py-16 mb-12 text-center">
                <h1 className="text-5xl font-serif font-bold text-bakery-900 mb-4">Our Menu</h1>
                <p className="text-bakery-600 max-w-xl mx-auto">Discover our selection of freshly baked artisanal breads, decadent pastries, and custom cakes.</p>
            </div>

            <div className="max-w-7xl mx-auto px-6">
                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
                    <div className="flex flex-wrap gap-2 justify-center">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${selectedCategory === category
                                    ? 'bg-accent-600 text-white shadow-lg scale-105'
                                    : 'bg-white text-bakery-600 hover:bg-bakery-100 border border-bakery-200'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-bakery-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search our menu..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-full border border-bakery-200 focus:border-accent-500 focus:ring-1 focus:ring-accent-500 outline-none transition-all placeholder:text-bakery-300"
                        />
                    </div>
                </div>

                {/* Product Grid */}
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <AnimatePresence>
                        {filteredProducts.map((product) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                key={product.id}
                                onClick={() => setSelectedProduct(product)}
                                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-bakery-50 flex flex-col cursor-pointer"
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                        <button
                                            onClick={(e) => handleAddToCart(e, product)}
                                            className="px-6 py-3 bg-white text-bakery-900 rounded-full font-bold shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2 hover:bg-accent-500 hover:text-white"
                                        >
                                            <ShoppingBag size={18} /> Add to Cart
                                        </button>
                                    </div>
                                    <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-bakery-900 shadow-sm border border-bakery-100">
                                        ₹{product.price}
                                    </span>
                                </div>

                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="mb-2">
                                        <span className="text-xs font-bold text-accent-500 uppercase tracking-wider">{product.category}</span>
                                    </div>
                                    <h3 className="text-xl font-serif font-bold text-bakery-900 mb-2 group-hover:text-accent-600 transition-colors">{product.name}</h3>
                                    <p className="text-bakery-500 text-sm line-clamp-2 mb-4 flex-1">{product.description}</p>

                                    <button
                                        onClick={(e) => handleAddToCart(e, product)}
                                        className="w-full py-3 rounded-xl border-2 border-bakery-100 text-bakery-700 font-bold hover:border-accent-500 hover:text-accent-600 transition-colors md:hidden"
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20 text-bakery-400">
                        <p className="text-xl">No treats found matching your search.</p>
                    </div>
                )}
            </div>

            <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        </div>
    );
};

export default Shop;
