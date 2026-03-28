import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FiHome, FiBox, FiShoppingBag, FiUser, FiLogOut, FiShoppingCart, FiLogIn } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import axios from 'axios';

const Sidebar = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartCount = cartItems.reduce((acc, i) => acc + i.qty, 0);

  const menuItems = [
    { icon: <FiBox />, label: 'Shop', path: '/' },
    { icon: <FiHome />, label: 'Dashboard', path: '/dashboard' },
    { icon: <FiShoppingBag />, label: 'Orders', path: '/orders' },
    { icon: <FiShoppingCart />, label: 'Cart', path: '/cart', badge: cartCount },
    { icon: <FiUser />, label: 'Profile', path: '/profile' },
  ];

  const handleLogout = async () => {
    try { await axios.post('http://localhost:5000/api/auth/logout', {}, { withCredentials: true }); } catch { }
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="w-64 h-screen fixed left-0 top-0 border-r border-white/10 glass-panel flex flex-col pt-8 pb-4 bg-slate-900/40">
      <div className="px-8 mb-12 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-500 to-blue-500 animate-pulse" />
        <h1 className="text-2xl font-bold font-sans tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
          NEXUS
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${isActive
                ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            {item.label}
            {item.badge > 0 && (
              <span className="ml-auto bg-purple-500/20 text-purple-300 text-xs px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>



      <div className="px-4 mt-auto space-y-1">
        {!user && (
          <NavLink to="/login" className="flex items-center gap-4 px-4 py-3 rounded-xl text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all duration-300">
            <FiLogIn className="text-xl" /> Login
          </NavLink>
        )}
        {user && (
          <button onClick={handleLogout} className="flex w-full items-center gap-4 px-4 py-3 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300">
            <FiLogOut className="text-xl" />
            Logout
          </button>
        )}
      </div>
    </div>
  );
};
export default Sidebar;

