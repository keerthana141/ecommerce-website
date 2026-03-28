import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiUser, FiMail, FiPhone, FiMapPin, FiEdit2, FiSave,
  FiShield, FiStar, FiPackage, FiHeart, FiCamera, FiLock,
  FiCheck, FiAlertCircle
} from 'react-icons/fi';
import { useSelector } from 'react-redux';

const stats = [
  { label: 'Orders',   value: '12',  icon: FiPackage, color: 'text-blue-400',   bg: 'bg-blue-500/10',   border: 'border-blue-500/20' },
  { label: 'Wishlist', value: '8',   icon: FiHeart,   color: 'text-pink-400',   bg: 'bg-pink-500/10',   border: 'border-pink-500/20' },
  { label: 'Reviews',  value: '5',   icon: FiStar,    color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
  { label: 'Level',    value: '42',  icon: FiShield,  color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
];

const activity = [
  { text: 'Ordered Quantum Keypad X',     time: '2 days ago',   dot: 'bg-blue-400' },
  { text: 'Left a review for Aura Pods',  time: '1 week ago',   dot: 'bg-yellow-400' },
  { text: 'Added Nova Watch to wishlist', time: '2 weeks ago',  dot: 'bg-pink-400' },
  { text: 'Account email verified',       time: '1 month ago',  dot: 'bg-green-400' },
];

const ProfilePage = () => {
  const { user } = useSelector((state) => state.auth);

  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name:     user?.name     || 'keerthana',
    email:    user?.email    ||'keerthanakeerthu2747@gmail.com',
    phone:    '+91 8122562814',
    location: 'Chennai, INDIA',
    bio:      'Tech enthusiast & early adopter. Always on the hunt for the next big thing in hardware.',
  });

  const handleSave = () => {
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const initial = (form.name || 'U').charAt(0).toUpperCase();

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Page Header */}
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-1">
            My Profile
          </h1>
          <p className="text-slate-500 text-sm">Manage your personal information and account settings</p>
        </div>
        {saved && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium"
          >
            <FiCheck /> Changes saved!
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ── LEFT COLUMN ── */}
        <div className="space-y-6">

          {/* Avatar Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 flex flex-col items-center text-center border-t-2 border-t-purple-500/50"
          >
            <div className="relative mb-4">
              <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-4xl font-bold text-white shadow-[0_0_30px_rgba(139,92,246,0.4)]">
                {initial}
              </div>
              <button className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-slate-800 border border-white/20 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700 transition-all shadow-lg">
                <FiCamera className="text-sm" />
              </button>
            </div>
            <h2 className="text-xl font-bold text-white">{form.name}</h2>
            <p className="text-slate-400 text-sm mt-1">{form.email}</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                PRO MEMBER
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                LVL 42
              </span>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="glass-card p-5"
          >
            <h3 className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-4">Account Stats</h3>
            <div className="grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <div key={s.label} className={`${s.bg} border ${s.border} rounded-xl p-3 flex flex-col items-center gap-1`}>
                  <s.icon className={`text-xl ${s.color}`} />
                  <span className={`text-2xl font-extrabold ${s.color}`}>{s.value}</span>
                  <span className="text-xs text-slate-400">{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-5"
          >
            <h3 className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-4">Recent Activity</h3>
            <ul className="space-y-4">
              {activity.map((a, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${a.dot}`} />
                  <div>
                    <p className="text-slate-200 text-sm">{a.text}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{a.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="lg:col-span-2 space-y-6">

          {/* Personal Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="glass-card p-6 border-t-2 border-t-blue-500/50"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <FiUser className="text-blue-400" /> Personal Information
              </h2>
              {!editing ? (
                <button
                  onClick={() => setEditing(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-all"
                >
                  <FiEdit2 className="text-sm" /> Edit
                </button>
              ) : (
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-500/20 border border-blue-500/40 text-sm text-blue-300 hover:bg-blue-500/30 transition-all font-semibold"
                >
                  <FiSave className="text-sm" /> Save Changes
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { label: 'Full Name',    icon: FiUser,    key: 'name',     type: 'text'  },
                { label: 'Email',        icon: FiMail,    key: 'email',    type: 'email' },
                { label: 'Phone',        icon: FiPhone,   key: 'phone',    type: 'tel'   },
                { label: 'Location',     icon: FiMapPin,  key: 'location', type: 'text'  },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-xs font-semibold tracking-wide text-slate-500 uppercase mb-2 flex items-center gap-1.5">
                    <field.icon className="text-slate-600" /> {field.label}
                  </label>
                  {editing ? (
                    <input
                      type={field.type}
                      value={form[field.key]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-blue-500/40 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all outline-none text-slate-200 text-sm"
                    />
                  ) : (
                    <div className="px-4 py-3 bg-white/3 border border-white/8 rounded-xl text-slate-200 text-sm">
                      {form[field.key]}
                    </div>
                  )}
                </div>
              ))}

              {/* Bio spans full width */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold tracking-wide text-slate-500 uppercase mb-2">Bio</label>
                {editing ? (
                  <textarea
                    rows={3}
                    value={form.bio}
                    onChange={(e) => setForm({ ...form, bio: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-blue-500/40 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all outline-none text-slate-200 text-sm resize-none"
                  />
                ) : (
                  <div className="px-4 py-3 bg-white/3 border border-white/8 rounded-xl text-slate-200 text-sm leading-relaxed">
                    {form.bio}
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Security Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6"
          >
            <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-5">
              <FiShield className="text-purple-400" /> Security
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/8 hover:border-white/15 transition-all group cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                    <FiLock className="text-purple-400" />
                  </div>
                  <div>
                    <p className="text-slate-200 text-sm font-semibold">Password</p>
                    <p className="text-slate-500 text-xs">Last changed 3 months ago</p>
                  </div>
                </div>
                <button className="text-xs text-purple-400 hover:text-purple-300 transition-colors font-medium">Change</button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                    <FiCheck className="text-green-400" />
                  </div>
                  <div>
                    <p className="text-slate-200 text-sm font-semibold">Email Verification</p>
                    <p className="text-slate-500 text-xs">Your email is verified</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
                  Verified
                </span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/8 hover:border-white/15 transition-all cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                    <FiAlertCircle className="text-orange-400" />
                  </div>
                  <div>
                    <p className="text-slate-200 text-sm font-semibold">Two-Factor Authentication</p>
                    <p className="text-slate-500 text-xs">Add an extra layer of security</p>
                  </div>
                </div>
                <button className="text-xs text-orange-400 hover:text-orange-300 transition-colors font-medium">Enable</button>
              </div>
            </div>
          </motion.div>

          {/* Danger Zone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-card p-6 border border-red-500/20"
          >
            <h2 className="text-lg font-bold text-red-400/80 mb-4">Danger Zone</h2>
            <div className="flex items-center justify-between p-4 rounded-xl bg-red-500/5 border border-red-500/20">
              <div>
                <p className="text-slate-200 text-sm font-semibold">Delete Account</p>
                <p className="text-slate-500 text-xs mt-0.5">Permanently remove your account and all data</p>
              </div>
              <button className="px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-semibold hover:bg-red-500/20 transition-all">
                Delete
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
