import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { FiZap, FiTrendingUp, FiStar } from 'react-icons/fi';

const ALL_PRODUCTS = [
  {
    id: 1,
    title: 'Neon Catalyst VR',
    category: 'VR & AR',
    status: 'AVAILABLE',
    description: 'Immersive next-gen VR headset with haptic feedback and ultra-retina display.',
    features: ['4K resolution per eye', 'Full body tracking', 'Wireless connectivity'],
    price: 899,
    badge: 'Best Seller',
  },
  {
    id: 2,
    title: 'Quantum Keypad X',
    category: 'Peripherals',
    status: 'LIMITED STOCK',
    description: 'Mechanical keyboard with individually addressable RGB and optical switches.',
    features: ['0.2ms response time', 'Aircraft-grade aluminum', 'Custom macro keys'],
    price: 189,
    badge: 'Hot',
  },
  {
    id: 3,
    title: 'Aura Sound Pods',
    category: 'Audio',
    status: 'AVAILABLE',
    description: 'True wireless earbuds with active noise cancellation and spatial audio processing.',
    features: ['40hr battery life', 'Studio quality sound', 'Sweat & water resistant'],
    price: 249,
    badge: null,
  },
  {
    id: 4,
    title: 'Nova Smart Watch',
    category: 'Wearables',
    status: 'PRE-ORDER',
    description: 'Advanced health tracking smartwatch with a borderless AMOLED display.',
    features: ['Blood oxygen monitor', 'ECG capabilities', 'Always-on display'],
    price: 399,
    badge: 'New',
  },
  {
    id: 5,
    title: 'HyperDrive SSD Pro',
    category: 'Storage',
    status: 'AVAILABLE',
    description: 'PCIe Gen 5 NVMe SSD delivering blazing read/write speeds for professionals.',
    features: ['14,000 MB/s read', '2TB capacity', 'NVMe thermal shield'],
    price: 279,
    badge: null,
  },
  {
    id: 6,
    title: 'Prism RGB Mouse',
    category: 'Peripherals',
    status: 'AVAILABLE',
    description: 'Ultra-lightweight gaming mouse with 32K DPI optical sensor and 300-hour battery.',
    features: ['32,000 DPI sensor', '300hr battery life', '5 programmable buttons'],
    price: 129,
    badge: 'Popular',
  },
  {
    id: 7,
    title: 'Vertex Ultra Monitor',
    category: 'Displays',
    status: 'AVAILABLE',
    description: '27" QD-OLED gaming monitor with 240Hz refresh rate and 0.03ms response time.',
    features: ['240Hz refresh rate', 'QD-OLED panel', '100% DCI-P3'],
    price: 1199,
    badge: 'Premium',
  },
  {
    id: 8,
    title: 'CryoFlow CPU Cooler',
    category: 'Cooling',
    status: 'LIMITED STOCK',
    description: 'Triple-tower air cooler designed for extreme overclocking performance.',
    features: ['TDP 350W+', '6 heat pipes', 'Zero-RPM fan mode'],
    price: 95,
    badge: null,
  },
  {
    id: 9,
    title: 'CloudSync Earset',
    category: 'Audio',
    status: 'AVAILABLE',
    description: 'Open-back audiophile headset built for multi-hour gaming sessions.',
    features: ['7.1 surround sound', 'Detachable mic', '50mm planar drivers'],
    price: 195,
    badge: null,
  },
  {
    id: 10,
    title: 'Apex AR Glasses',
    category: 'VR & AR',
    status: 'PRE-ORDER',
    description: 'Sleek augmented reality glasses with full-day battery and hands-free control.',
    features: ['120° FOV', 'Eye tracking', 'Prescription lens ready'],
    price: 1499,
    badge: 'New',
  },
  {
    id: 11,
    title: 'NeuroLink Controller',
    category: 'Peripherals',
    status: 'AVAILABLE',
    description: 'Haptic feedback game controller with adaptive triggers and motion sensing.',
    features: ['Adaptive triggers', 'Hall-effect sticks', '30hr battery'],
    price: 159,
    badge: null,
  },
  {
    id: 12,
    title: 'Pulse Fitness Band',
    category: 'Wearables',
    status: 'AVAILABLE',
    description: 'Advanced fitness tracker with continuous ECG, SpO2, and sleep staging.',
    features: ['7-day battery', 'GPS built-in', 'Water resistant 50m'],
    price: 119,
    badge: 'Sale',
  },
];

const CATEGORIES = ['All', 'Peripherals', 'Audio', 'Wearables', 'VR & AR', 'Displays', 'Storage', 'Cooling'];

const SORT_OPTIONS = [
  { label: 'Newest', fn: (a, b) => b.id - a.id },
  { label: 'Price: Low → High', fn: (a, b) => a.price - b.price },
  { label: 'Price: High → Low', fn: (a, b) => b.price - a.price },
];

const HomePage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortIdx, setSortIdx] = useState(0);
  const [showSort, setShowSort] = useState(false);

  const filtered = ALL_PRODUCTS
    .filter(p => activeCategory === 'All' || p.category === activeCategory)
    .sort(SORT_OPTIONS[sortIdx].fn);

  return (
    <div className="pb-12">

      {/* ── Hero Banner ── */}
      <div className="relative overflow-hidden mx-8 mt-8 mb-10 rounded-2xl border border-white/10 bg-gradient-to-r from-[#0f172a] via-[#1e1b4b] to-[#0c0a1e] min-h-[180px] flex items-center px-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(99,102,241,0.25),transparent_60%)]" />
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20"
          style={{ background: 'radial-gradient(circle at 80% 50%, #7c3aed 0%, transparent 60%)' }} />
        {/* floating orbs */}
        <div className="absolute top-4 right-24 w-24 h-24 rounded-full bg-blue-500/10 blur-2xl" />
        <div className="absolute bottom-2 right-48 w-16 h-16 rounded-full bg-purple-500/15 blur-xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <FiZap className="text-yellow-400" />
            <span className="text-yellow-400 text-xs font-bold uppercase tracking-widest">Flash Deals — Up to 40% Off</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white mb-2 leading-tight">
            Next-Gen Tech,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Delivered to You</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-sm">Shop the latest in VR, audio, wearables and pro peripherals — all in one place.</p>
        </div>

        <div className="absolute right-8 flex gap-6 opacity-80">
          {[
            { icon: FiTrendingUp, label: '1,200+ Products', color: 'text-blue-400' },
            { icon: FiStar,       label: '4.9★ Avg Rating', color: 'text-yellow-400' },
            { icon: FiZap,       label: 'Fast Delivery',    color: 'text-purple-400' },
          ].map(({ icon: Icon, label, color }) => (
            <div key={label} className="hidden xl:flex flex-col items-center gap-1">
              <Icon className={`text-2xl ${color}`} />
              <span className="text-slate-400 text-xs whitespace-nowrap">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Toolbar ── */}
      <div className="px-8 mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 border ${
                activeCategory === cat
                  ? 'bg-blue-500/20 text-blue-300 border-blue-500/50 shadow-[0_0_12px_rgba(59,130,246,0.2)]'
                  : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort Dropdown */}
        <div className="relative flex-shrink-0">
          <button
            onClick={() => setShowSort(!showSort)}
            className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-300 hover:bg-white/10 transition-colors flex items-center gap-2"
          >
            Sort: <span className="text-white font-medium">{SORT_OPTIONS[sortIdx].label}</span>
            <span className="text-slate-500">{showSort ? '▲' : '▼'}</span>
          </button>
          <AnimatePresence>
            {showSort && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute right-0 top-full mt-2 z-30 glass-card py-2 min-w-[180px] shadow-2xl"
              >
                {SORT_OPTIONS.map((opt, i) => (
                  <button
                    key={opt.label}
                    onClick={() => { setSortIdx(i); setShowSort(false); }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                      sortIdx === i ? 'text-blue-400 bg-blue-500/10' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Product Count ── */}
      <div className="px-8 mb-6 flex items-center justify-between">
        <p className="text-slate-500 text-sm">
          Showing <span className="text-slate-200 font-semibold">{filtered.length}</span> products
          {activeCategory !== 'All' && <> in <span className="text-blue-400 font-medium">{activeCategory}</span></>}
        </p>
      </div>

      {/* ── Product Grid ── */}
      <div className="px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + sortIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, type: 'spring', stiffness: 260, damping: 22 }}
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="text-5xl mb-4">🔭</p>
            <p className="text-xl font-bold text-slate-300">No products found</p>
            <p className="text-slate-500 mt-2 text-sm">Try a different category filter</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
