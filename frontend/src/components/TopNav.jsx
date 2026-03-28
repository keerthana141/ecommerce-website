import React from 'react';
import { FiSearch, FiBell, FiShoppingCart } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const TopNav = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const { user } = useSelector((state) => state.auth);
  const cartCount = cartItems.reduce((acc, i) => acc + i.qty, 0);
  return (
    <div className="h-20 border-b border-white/10 glass-panel flex items-center justify-between px-8 bg-slate-900/40 sticky top-0 z-20">
      <div className="relative w-96 group">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-400 transition-colors" />
        <input 
          type="text" 
          placeholder="Search for products..." 
          className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-4 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder:text-slate-500"
        />
      </div>

      <div className="flex items-center gap-5">
        <button className="relative p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-all group">
          <FiBell className="text-xl" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full" />
        </button>

        <Link to="/cart" className="relative p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-all">
          <FiShoppingCart className="text-xl" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full text-white text-[10px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Link>

        <div className="flex items-center gap-3 pl-2 border-l border-white/10">
          {user && <span className="text-sm text-slate-300 font-medium hidden md:block">{user.name}</span>}
          <Link to="/profile" className="h-10 w-10 rounded-full overflow-hidden border-2 border-indigo-500/50 shadow-[0_0_15px_rgba(99,102,241,0.3)] cursor-pointer transition-transform hover:scale-105 flex items-center justify-center bg-gradient-to-tr from-purple-500 to-blue-500">
            {user ? (
              <span className="text-white font-bold text-sm">{user.name?.charAt(0).toUpperCase()}</span>
            ) : (
              <img src="https://i.pravatar.cc/150?img=68" alt="Profile" className="w-full h-full object-cover" />
            )}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopNav;

