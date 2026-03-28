import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiPackage, FiClock, FiCheckCircle, FiTruck } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import axios from 'axios';

const statusConfig = {
    Pending:   { icon: FiClock,        color: 'text-yellow-400',  bg: 'bg-yellow-500/20',  border: 'border-yellow-500/30' },
    Shipped:   { icon: FiTruck,        color: 'text-blue-400',    bg: 'bg-blue-500/20',    border: 'border-blue-500/30' },
    Delivered: { icon: FiCheckCircle,  color: 'text-green-400',   bg: 'bg-green-500/20',   border: 'border-green-500/30' },
};

const OrdersPage = () => {
    const { user } = useSelector((state) => state.auth);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            axios.get('http://localhost:5000/api/orders/myorders', { withCredentials: true })
                .then(res => setOrders(res.data))
                .catch(() => setOrders([]))
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, [user]);

    const mockOrders = [
        { _id: 'NX-77382', products: [{ price: 189 }], total: 189, status: 'Shipped',   createdAt: '2026-10-24' },
        { _id: 'NX-55291', products: [{ price: 899 }], total: 899, status: 'Delivered', createdAt: '2026-09-15' },
        { _id: 'NX-33104', products: [{ price: 249 }], total: 249, status: 'Pending',   createdAt: '2026-08-03' },
    ];

    const displayOrders = orders.length > 0 ? orders : mockOrders;

    return (
        <div className="p-8">
            <div className="mb-10">
                <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-2">My Orders</h1>
                <p className="text-slate-400">Track and manage your purchases</p>
            </div>

            {loading ? (
                <div className="flex items-center justify-center h-64">
                    <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                </div>
            ) : (
                <div className="space-y-4">
                    {displayOrders.map((order, i) => {
                        const cfg = statusConfig[order.status] || statusConfig.Pending;
                        const Icon = cfg.icon;
                        return (
                            <motion.div
                                key={order._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.08 }}
                                className="glass-card p-6 flex items-center justify-between gap-4 hover:border-white/20 transition-all cursor-pointer group"
                            >
                                <div className="flex items-center gap-5">
                                    <div className={`w-14 h-14 rounded-xl ${cfg.bg} border ${cfg.border} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}>
                                        <Icon className={`text-2xl ${cfg.color}`} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-white mb-1 group-hover:text-blue-200 transition-colors">
                                            Order #{order._id.toString().slice(-6).toUpperCase()}
                                        </p>
                                        <p className="text-xs text-slate-400 flex items-center gap-2">
                                            <FiClock className="inline" />
                                            {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                                            &nbsp;•&nbsp;{order.products?.length || 1} item{(order.products?.length || 1) > 1 ? 's' : ''}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6">
                                    <span className={`px-3 py-1 text-xs uppercase tracking-widest rounded-full font-bold ${cfg.bg} ${cfg.color} border ${cfg.border}`}>
                                        {order.status}
                                    </span>
                                    <div className="text-right">
                                        <p className="text-xs text-slate-500 mb-0.5">Total</p>
                                        <p className="text-xl font-bold text-white">${Number(order.total).toFixed(2)}</p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default OrdersPage;
