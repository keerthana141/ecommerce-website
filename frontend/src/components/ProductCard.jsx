import React from 'react';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiCheckCircle, FiHeart } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

const statusColors = {
  'AVAILABLE':     'bg-green-500/15  border-green-500/30  text-green-400',
  'LIMITED STOCK': 'bg-orange-500/15 border-orange-500/30 text-orange-400',
  'PRE-ORDER':     'bg-blue-500/15   border-blue-500/30   text-blue-400',
};

const badgeColors = {
  'Best Seller': 'bg-yellow-500/20 text-yellow-300',
  'Hot':         'bg-red-500/20    text-red-300',
  'New':         'bg-cyan-500/20   text-cyan-300',
  'Popular':     'bg-purple-500/20 text-purple-300',
  'Premium':     'bg-indigo-500/20 text-indigo-300',
  'Sale':        'bg-pink-500/20   text-pink-300',
};

const ProductCard = ({ id, title, status, description, features, price, image, badge }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart({ id, title, price, image }));
  };

  const statusClass = statusColors[status] || statusColors['AVAILABLE'];

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="glass-card flex flex-col group relative overflow-hidden h-full"
    >
      {/* Glow orb */}
      <div className="absolute top-0 right-0 w-28 h-28 bg-purple-500/15 rounded-full blur-3xl -mr-8 -mt-8 pointer-events-none transition-all group-hover:bg-blue-500/25" />

      {/* Image area / Icon area */}
      <div className="relative h-44 bg-gradient-to-br from-slate-800/60 to-slate-900/40 rounded-t-2xl flex items-center justify-center border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.12),transparent_70%)]" />
        {image ? (
          <img src={image} alt={title} className="h-32 w-32 object-contain relative z-10" />
        ) : (
          <div className="text-6xl relative z-10 select-none opacity-60">
            {['🎮','🎧','⌨️','⌚','💿','🖥️','🖱️','❄️'][id % 8]}
          </div>
        )}

        {/* Badge */}
        {badge && (
          <span className={`absolute top-3 left-3 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${badgeColors[badge] || 'bg-white/10 text-white'}`}>
            {badge}
          </span>
        )}

        {/* Wishlist */}
        <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-900/60 border border-white/10 flex items-center justify-center text-slate-400 hover:text-pink-400 hover:border-pink-500/40 transition-all opacity-0 group-hover:opacity-100">
          <FiHeart className="text-sm" />
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Title + Status */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-white text-base leading-snug group-hover:text-blue-200 transition-colors line-clamp-2">
            {title}
          </h3>
          <span className={`flex-shrink-0 px-2 py-0.5 text-[9px] font-bold tracking-widest uppercase rounded-full border ${statusClass}`}>
            {status || 'AVAILABLE'}
          </span>
        </div>

        <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2">{description}</p>

        {/* Features */}
        <ul className="space-y-1.5 mb-5 flex-1">
          {features && features.slice(0, 3).map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
              <FiCheckCircle className="text-blue-400/80 flex-shrink-0 text-[11px]" />
              {feature}
            </li>
          ))}
        </ul>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div>
            <span className="text-xs text-slate-500 block mb-0.5">Price</span>
            <span className="text-xl font-extrabold text-white">${price.toLocaleString()}</span>
          </div>
          <button
            onClick={handleAddToCart}
            className="glow-button px-4 py-2 text-xs font-bold flex items-center gap-1.5 border border-white/10 text-white"
          >
            <FiShoppingCart className="text-sm" /> Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
