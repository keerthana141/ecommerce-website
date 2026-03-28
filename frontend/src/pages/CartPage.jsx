import React from 'react';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiTrash2, FiPlus, FiMinus, FiArrowRight, FiZap, FiTruck, FiShield } from 'react-icons/fi';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQty, addToCart } from '../store/cartSlice';
import { Link } from 'react-router-dom';

const RECOMMENDATIONS = [
  {
    id: 6,
    title: 'Prism RGB Mouse',
    price: 129,
    image: null,
    badge: 'Popular'
  },
  {
    id: 11,
    title: 'NeuroLink Controller',
    price: 159,
    image: null,
    badge: null
  },
  {
    id: 5,
    title: 'HyperDrive SSD Pro',
    price: 279,
    image: null,
    badge: null
  }
];

const CartPage = () => {
    const dispatch = useDispatch();
    const items = useSelector((state) => state.cart.items);
    const total = items.reduce((acc, item) => acc + item.price * item.qty, 0);

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
    };

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center min-h-[70vh]">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }} 
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center"
                >
                    <div className="w-32 h-32 rounded-full bg-slate-800/50 flex items-center justify-center mb-8 border border-white/5 shadow-2xl">
                        <FiShoppingCart className="text-5xl text-slate-600" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-4">Your NEXUS is Empty</h2>
                    <p className="text-slate-500 mb-10 max-w-sm">Looks like you haven't added any high-tech gear to your arsenal yet.</p>
                    <Link to="/products" className="glow-button px-10 py-4 text-white font-bold text-sm border border-white/10 uppercase tracking-widest">
                        Browse Catalog
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-2">Shopping Cart</h1>
                    <p className="text-slate-500 text-sm">Review your items before proceeding to secure checkout</p>
                </div>
                <div className="flex items-center gap-6 text-xs font-semibold tracking-widest text-slate-500 uppercase">
                    <span className="flex items-center gap-2"><FiTruck className="text-blue-400" /> Free Shipping</span>
                    <span className="flex items-center gap-2"><FiShield className="text-green-400" /> Secure Encryption</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="space-y-4">
                        {items.map((item, i) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="glass-card p-6 flex flex-col sm:flex-row items-center gap-6 relative group"
                            >
                                <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-slate-800 to-slate-900 border border-white/5 flex items-center justify-center flex-shrink-0 relative overflow-hidden group-hover:border-blue-500/30 transition-colors">
                                    <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <span className="text-3xl relative z-10">
                                        {['🎮','🎧','⌨️','⌚','💿','🖥️','🖱️','❄️'][item.id % 8]}
                                    </span>
                                </div>
                                <div className="flex-1 min-w-0 text-center sm:text-left">
                                    <h3 className="font-bold text-white text-lg truncate mb-1 group-hover:text-blue-200 transition-colors">{item.title}</h3>
                                    <p className="text-slate-500 text-sm flex items-center justify-center sm:justify-start gap-2">
                                        <span className="text-blue-400 font-bold">${item.price}</span> per unit
                                    </p>
                                </div>
                                <div className="flex items-center gap-3 bg-white/5 p-1 rounded-xl border border-white/5">
                                    <button
                                        onClick={() => dispatch(updateQty({ id: item.id, qty: Math.max(1, item.qty - 1) }))}
                                        className="w-10 h-10 rounded-lg bg-slate-800 border border-white/5 flex items-center justify-center hover:bg-slate-700 transition-colors text-slate-300 active:scale-95"
                                    >
                                        <FiMinus />
                                    </button>
                                    <span className="w-10 text-center font-bold text-white text-lg">{item.qty}</span>
                                    <button
                                        onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty + 1 }))}
                                        className="w-10 h-10 rounded-lg bg-slate-800 border border-white/5 flex items-center justify-center hover:bg-slate-700 transition-colors text-slate-300 active:scale-95"
                                    >
                                        <FiPlus />
                                    </button>
                                </div>
                                <div className="text-right min-w-[100px]">
                                    <p className="font-black text-white text-xl">${(item.price * item.qty).toLocaleString()}</p>
                                </div>
                                <button
                                    onClick={() => dispatch(removeFromCart(item.id))}
                                    className="sm:absolute sm:top-4 sm:right-4 p-2 rounded-lg text-slate-600 hover:text-red-400 hover:bg-red-500/10 transition-all active:scale-90"
                                >
                                    <FiTrash2 />
                                </button>
                            </motion.div>
                        ))}
                    </div>

                    {/* Upsell / Recommendations */}
                    <div className="mt-12">
                        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            <FiZap className="text-yellow-400" /> Complete Your Suite
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {RECOMMENDATIONS.map((rec) => (
                                <div key={rec.id} className="glass-card p-4 border border-white/5 hover:border-blue-500/20 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center text-xl flex-shrink-0">
                                            {['🎮','🎧','⌨️','⌚','💿','🖥️','🖱️','❄️'][rec.id % 8]}
                                        </div>
                                        <div className="min-w-0">
                                            <h4 className="font-bold text-xs text-white truncate">{rec.title}</h4>
                                            <p className="text-blue-400 font-bold text-xs">${rec.price}</p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => handleAddToCart(rec)}
                                        className="w-full mt-4 py-2 rounded-lg bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:bg-blue-500/10 hover:text-blue-300 hover:border-blue-500/20 transition-all"
                                    >
                                        Add to Set
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="space-y-6">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        className="glass-card p-8 h-fit border-t-4 border-t-blue-500/50 sticky top-28 shadow-2xl overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
                        
                        <h2 className="text-2xl font-black text-white mb-8">Summary</h2>
                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Subtotal</span>
                                <span className="text-slate-200 font-bold">${total.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Shipping</span>
                                <span className="text-green-400 font-bold uppercase tracking-widest text-[10px]">Free</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Tax</span>
                                <span className="text-slate-200 font-bold">$0.00</span>
                            </div>
                        </div>
                        <div className="border-t border-white/5 pt-6 flex justify-between items-center mb-10">
                            <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Total</span>
                            <span className="text-4xl font-black text-white tracking-tighter">${total.toLocaleString()}</span>
                        </div>
                        <button className="w-full glow-button py-5 text-white font-black tracking-widest uppercase text-sm border border-white/10 flex items-center justify-center gap-3 group shadow-2xl">
                            Proceed to Payment <FiArrowRight className="text-lg group-hover:translate-x-1 transition-transform" />
                        </button>

                        <div className="mt-8 pt-8 border-t border-white/5 text-center">
                            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-4">Secured Payments By</p>
                            <div className="flex items-center justify-center gap-4 grayscale opacity-30">
                                <div className="w-8 h-5 bg-white/20 rounded" />
                                <div className="w-8 h-5 bg-white/20 rounded" />
                                <div className="w-8 h-5 bg-white/20 rounded" />
                            </div>
                        </div>
                    </motion.div>

                    <div className="p-6 glass-card border-none bg-blue-500/5 items-center flex gap-4">
                        <FiZap className="text-blue-400 text-xl flex-shrink-0" />
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                            Members get <span className="text-blue-300 font-bold">Nexus Points</span> on every purchase. You'll earn {(total/10).toFixed(0)} points.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;

