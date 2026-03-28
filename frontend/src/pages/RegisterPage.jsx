import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { setUser, setLoading, setError } from '../store/authSlice';

const RegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [localError, setLocalError] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLocalError('');
        dispatch(setLoading(true));
        try {
            const { data } = await axios.post('http://localhost:5000/api/auth/register', { name, email, password }, { withCredentials: true });
            dispatch(setUser(data));
            navigate('/dashboard');
        } catch (err) {
            const msg = err.response?.data?.message || 'Registration failed. Please try again.';
            setLocalError(msg);
            dispatch(setError(msg));
        } finally {
            dispatch(setLoading(false));
        }
    };

    return (
        <div className="flex items-center justify-center h-full p-8 px-4 relative">
            
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none" />

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full glass-card p-10 relative z-10 border-t-2 border-t-blue-500/50"
            >
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Join NEXUS</h2>
                    <p className="text-slate-400 mt-2 text-sm">Create your futuristic account</p>
                </div>

                {localError && (
                    <div className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                        {localError}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-xs font-semibold tracking-wide text-slate-400 uppercase mb-2">Full Name</label>
                        <input 
                            type="text" 
                            value={name} 
                            onChange={(e) => setName(e.target.value)} 
                            required 
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder:text-slate-600 outline-none text-slate-200" 
                            placeholder="John Doe"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold tracking-wide text-slate-400 uppercase mb-2">Email Address</label>
                        <input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder:text-slate-600 outline-none text-slate-200" 
                            placeholder="john@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold tracking-wide text-slate-400 uppercase mb-2">Password</label>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder:text-slate-600 outline-none text-slate-200" 
                            placeholder="••••••••"
                        />
                    </div>
                    <button type="submit" className="w-full glow-button mt-4 py-3 text-white font-bold tracking-wide uppercase text-sm border border-white/10">
                        Create Account
                    </button>
                </form>
                
                <p className="text-center text-slate-500 text-sm mt-6">
                    Already have an account? <Link to="/login" className="text-blue-400 hover:text-blue-300 transition-colors">Sign in here</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default RegisterPage;

