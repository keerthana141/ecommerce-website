import React from 'react';
import { motion } from 'framer-motion';
import { FiPackage, FiZap, FiStar, FiClock, FiActivity, FiSearch } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const UserDashboard = () => {
    const { user } = useSelector((state) => state.auth);

    const stats = [
        { label: 'Nexus Points', value: '4,250', icon: FiZap, color: 'text-blue-400', bg: 'bg-blue-500/10' },
        { label: 'Orders Made', value: '12', icon: FiPackage, color: 'text-purple-400', bg: 'bg-purple-500/10' },
        { label: 'Wishlist', value: '8', icon: FiStar, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
        { label: 'Reviews', value: '5', icon: FiActivity, color: 'text-green-400', bg: 'bg-green-500/10' },
    ];

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-2 uppercase tracking-tighter">Command Center</h1>
                    <p className="text-slate-500 text-sm">Welcome back, <span className="text-blue-400 font-bold">{user?.name || 'Operative'}</span>. System online.</p>
                </div>
                <div className="flex items-center gap-4">
                    <Link to="/" className="px-6 py-2 rounded-xl bg-white/5 border border-white/5 text-xs font-bold uppercase tracking-widest text-slate-400 hover:bg-white/10 hover:text-white transition-all transition-all">
                        Go to Shop
                    </Link>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {stats.map((stat, i) => (
                    <motion.div 
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-6 border border-white/5 relative overflow-hidden group"
                    >
                        <div className={`absolute top-0 right-0 w-16 h-16 ${stat.color} opacity-5 blur-2xl group-hover:opacity-10 transition-opacity`} />
                        <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center text-xl`}>
                                <stat.icon className={stat.color} />
                            </div>
                            <div>
                                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
                                <p className="text-2xl font-black text-white tracking-tighter">{stat.value}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* System Status / Status Card */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card p-8 border border-white/5 flex flex-col justify-between"
                >
                    <div>
                        <h2 className="text-xl font-black text-white mb-6 uppercase tracking-widest flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            System Status
                        </h2>
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <span className="text-slate-500 text-xs font-bold uppercase">Membership</span>
                                <span className="text-blue-400 text-xs font-black tracking-widest uppercase px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">Pro Tier</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-slate-500 text-xs font-bold uppercase">Account Health</span>
                                <span className="text-green-400 text-xs font-black tracking-widest uppercase">Excellent</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-slate-500 text-xs font-bold uppercase">Points Balance</span>
                                <span className="text-white text-xs font-black tracking-widest uppercase">4,250 NX</span>
                            </div>
                        </div>
                    </div>
                    <div className="mt-10 pt-6 border-t border-white/5">
                        <Link to="/profile" className="w-full py-4 rounded-xl bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:bg-white/10 hover:text-white transition-all text-center block">
                            Manage Secure Profile
                        </Link>
                    </div>
                </motion.div>

                {/* Tracking Overview */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="glass-card p-8 lg:col-span-2 relative overflow-hidden flex flex-col"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-2">
                            <FiPackage className="text-blue-400" />
                            Delivery Tracking
                        </h2>
                        <Link to="/orders" className="text-[10px] font-black uppercase tracking-widest text-blue-400 hover:text-blue-300 transition-colors">History</Link>
                    </div>
                    
                    <div className="space-y-4">
                        {[
                            { id: '#NX-77382', item: 'Quantum Keypad X', status: 'Shipped', date: 'Oct 24, 2026', total: '$189.00' },
                            { id: '#NX-55291', item: 'Neon Catalyst VR', status: 'In Transit', date: 'Sep 15, 2026', total: '$899.00' }
                        ].map((order, i) => (
                            <div key={i} className="bg-white/3 border border-white/5 p-6 rounded-2xl flex items-center justify-between hover:bg-white/5 transition-all group cursor-pointer">
                                <div className="flex items-center gap-6">
                                    <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
                                        <FiPackage className="text-2xl" />
                                    </div>
                                    <div>
                                        <p className="font-black text-white text-lg tracking-tighter group-hover:text-blue-300 transition-colors">{order.item}</p>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2 mt-1"><FiClock className="text-blue-500" /> {order.date} • {order.id}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`px-4 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-full border ${order.status === 'Delivered' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'}`}>
                                        {order.status}
                                    </span>
                                    <p className="font-black text-white text-xl mt-3 tracking-tighter">{order.total}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-auto pt-8">
                        <div className="bg-blue-500/5 p-4 rounded-xl border border-blue-500/10 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                                <FiSearch className="text-blue-400" />
                            </div>
                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest leading-relaxed">
                                Need help with a package? <span className="text-blue-300 cursor-pointer">Contact System Support</span>
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default UserDashboard;

