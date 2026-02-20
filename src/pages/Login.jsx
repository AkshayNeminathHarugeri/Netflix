import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            return setError('Please fill in all fields');
        }

        try {
            setError('');
            setLoading(true);
            await login(email, password);
            navigate('/home');
        } catch (err) {
            setError('Failed to log in. Please check your credentials.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black bg-opacity-40 bg-[url('https://wallpapers.com/images/hd/optimus-prime-cool-portrait-id9g47o7beak05i4.jpg')] bg-cover bg-center bg-blend-overlay">
            <div className="bg-black/60 p-12 rounded-3xl w-full max-w-md border border-white/10 shadow-[0_0_40px_rgba(0,210,255,0.2)] backdrop-blur-xl">
                <div className="flex flex-col items-center mb-10">
                    <div className="w-16 h-1 bg-[#00d2ff] rounded-full mb-6 shadow-[0_0_15px_rgba(0,210,255,0.8)]"></div>
                    <h2 className="text-4xl font-black text-white tracking-widest italic uppercase text-center leading-none">
                        LOG IN <br /><span className="text-[#00d2ff]"></span>
                    </h2>
                    <p className="text-[#00d2ff] text-[9px] tracking-[0.4em] font-medium mt-4 uppercase opacity-80">Secure Tactical Link</p>
                </div>

                {error && <div className="bg-red-500/20 border border-red-500/50 text-white p-3 rounded-xl mb-6 text-xs font-medium text-center backdrop-blur-md">{error}</div>}

                <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
                    <input
                        type="email"
                        placeholder="OPERATOR ID"
                        className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-[#00d2ff] focus:bg-white/10 transition-all font-mono text-sm placeholder:text-white/30"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="ACCESS TOKEN"
                        className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-[#00d2ff] focus:bg-white/10 transition-all font-mono text-sm placeholder:text-white/30"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                        disabled={loading}
                        className="w-full p-4 bg-[#00d2ff] hover:bg-[#33dfff] text-black font-black rounded-2xl mt-4 active:scale-[0.98] transition-all disabled:opacity-50 uppercase tracking-[0.2em] text-sm shadow-[0_10px_20px_rgba(0,210,255,0.3)]"
                    >
                        {loading ? 'SYNCING...' : 'LOG IN'}
                    </button>
                </form>
                <div className="mt-12 text-center">
                    <p className="text-white/40 text-[10px] font-mono tracking-wider uppercase mb-2">New User</p>
                    <Link to="/signup" className="text-[#00d2ff] hover:text-white transition-colors text-xs font-bold uppercase tracking-widest">Sign Up</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
