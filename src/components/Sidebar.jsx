import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ShoppingBag, Grid, Heart, ShoppingCart, Settings, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
    const links = [
        { name: 'Home', icon: Home, path: '/' },
        { name: 'Shop', icon: ShoppingBag, path: '/shop' },
        { name: 'Categories', icon: Grid, path: '/categories' },
        { name: 'Favorites', icon: Heart, path: '/favorites' },
        { name: 'Cart', icon: ShoppingCart, path: '/cart' },
    ];

    return (
        <motion.aside
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 bg-void-950 border-r border-void-800 z-50 p-6"
        >
            <div className="flex items-center gap-2 mb-10 px-2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <span className="text-black font-bold text-xl">V</span>
                </div>
                <span className="text-2xl font-bold tracking-tighter text-white">VOID</span>
            </div>

            <nav className="flex-1 space-y-2">
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${isActive
                                ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                                : 'text-void-400 hover:text-white hover:bg-void-900'
                            }`
                        }
                    >
                        <link.icon size={20} strokeWidth={2} />
                        <span className="font-medium">{link.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="pt-6 border-t border-void-800">
                <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-void-400 hover:text-red-400 hover:bg-void-900 transition-colors">
                    <Settings size={20} />
                    <span className="font-medium">Settings</span>
                </button>
                <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-void-400 hover:text-red-400 hover:bg-void-900 transition-colors">
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </motion.aside>
    );
};

export default Sidebar;
