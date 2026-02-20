import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email || !password || !confirmPassword) {
            return setError('Please fill in all fields');
        }

        if (password.length < 6) {
            return setError('Password must be at least 6 characters');
        }

        if (password !== confirmPassword) {
            return setError('Passwords do not match');
        }

        try {
            setError('');
            setLoading(true);
            await signup(email, password);
            navigate('/home');
        } catch (err) {
            setError('Failed to create an account. ' + (err.message || ''));
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black bg-opacity-40 bg-[url('https://wallpapers.com/images/hd/optimus-prime-cool-portrait-id9g47o7beak05i4.jpg')] bg-cover bg-center bg-blend-overlay">
            <div className="bg-black/60 p-12 rounded-3xl w-full max-w-md border border-white/10 shadow-[0_0_40px_rgba(255,140,0,0.2)] backdrop-blur-xl">
                <div className="flex flex-col items-center mb-10">
                    <div className="w-16 h-1 bg-[#ff8c00] rounded-full mb-6 shadow-[0_0_15px_rgba(255,140,0,0.8)]"></div>
                    <h2 className="text-4xl font-black text-white tracking-widest italic uppercase text-center leading-none">
                        ENLIST <br /><span className="text-[#ff8c00]">FORCE</span>
                    </h2>
                    <p className="text-[#ff8c00] text-[9px] tracking-[0.4em] font-medium mt-4 uppercase opacity-80">Recruitment Terminal</p>
                </div>

                {error && <div className="bg-red-500/20 border border-red-500/50 text-white p-3 rounded-xl mb-6 text-xs font-medium text-center backdrop-blur-md">{error}</div>}

                <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
                    <input
                        type="email"
                        placeholder="RECRUIT EMAIL"
                        className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-[#ff8c00] focus:bg-white/10 transition-all font-mono text-sm placeholder:text-white/30"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="CREATE ACCESS TOKEN"
                        className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-[#ff8c00] focus:bg-white/10 transition-all font-mono text-sm placeholder:text-white/30"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="VERIFY ACCESS TOKEN"
                        className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-[#ff8c00] focus:bg-white/10 transition-all font-mono text-sm placeholder:text-white/30"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <button
                        disabled={loading}
                        className="w-full p-4 bg-[#ff8c00] hover:bg-[#ffaa33] text-black font-black rounded-2xl mt-4 active:scale-[0.98] transition-all disabled:opacity-50 uppercase tracking-[0.2em] text-sm shadow-[0_10px_20px_rgba(255,140,0,0.3)]"
                    >
                        {loading ? 'ENLISTING...' : 'CONFIRM ENLISTMENT'}
                    </button>
                </form>
                <div className="mt-10 text-center">
                    <p className="text-white/40 text-[10px] font-mono tracking-wider uppercase mb-2">Already part of the force?</p>
                    <Link to="/login" className="text-[#ff8c00] hover:text-white transition-colors text-xs font-bold uppercase tracking-widest">Return to Login</Link>
                </div>
            </div>
        </div>
    );
};

export default Signup;
