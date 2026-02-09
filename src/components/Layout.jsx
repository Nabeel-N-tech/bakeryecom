import React from 'react';
import Navbar from './Navbar';

import { Outlet, useLocation } from 'react-router-dom';

const Layout = () => {
    const location = useLocation();

    // Check if we are on the home page for special styling if needed
    const isHome = location.pathname === '/';
    // Hide footer on specific pages to avoid clutter

    return (
        <div className="min-h-screen bg-bakery-50 flex flex-col font-sans text-bakery-900 selection:bg-accent-500 selection:text-white">
            <Navbar />

            <main className={`flex-grow ${isHome ? '' : 'pt-24 px-4 max-w-7xl mx-auto w-full'}`}>
                <Outlet />
            </main>
<footer className="bg-bakery-900 text-white ">
    <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/20 text-center text-white/70 text-sm">
                        © {new Date().getFullYear()} Quilon Bakery. All rights reserved.
                    </div>
</footer>

                    
            
        


        </div>
    );
};

export default Layout;
