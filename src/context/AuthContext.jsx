import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);

    // Mock restore session
    useEffect(() => {
        const storedUser = localStorage.getItem('bakery_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        const storedOrders = localStorage.getItem('bakery_orders');
        if (storedOrders) {
            setOrders(JSON.parse(storedOrders));
        }
    }, []);

    const login = (email, password) => {
        // Mock login logic
        if (email && password) {
            const mockUser = { email, name: email.split('@')[0] };
            setUser(mockUser);
            localStorage.setItem('bakery_user', JSON.stringify(mockUser));
            toast.success(`Welcome back, ${mockUser.name}!`);
            return true;
        }
        toast.error('Invalid credentials');
        return false;
    };

    const register = (name, email, password) => {
        if (name && email && password) {
            const mockUser = { name, email };
            setUser(mockUser);
            localStorage.setItem('bakery_user', JSON.stringify(mockUser));
            toast.success(`Welcome to the family, ${name}!`);
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('bakery_user');
        toast.success("See you soon!");
    };

    const addOrder = (order) => {
        const newOrders = [order, ...orders];
        setOrders(newOrders);
        localStorage.setItem('bakery_orders', JSON.stringify(newOrders));
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, orders, addOrder }}>
            {children}
        </AuthContext.Provider>
    );
};
