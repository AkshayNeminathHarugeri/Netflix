import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onSearch }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error('Failed to log out', error);
        }
    };

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        onSearch(value);
    };

    return (
        <nav className={`fixed top-0 w-full z-50 transition-colors duration-500 px-4 md:px-12 py-4 flex items-center justify-between ${isScrolled ? 'bg-netflix-black' : 'bg-transparent bg-gradient-to-b from-black/70 to-transparent'}`}>
            <div className="flex items-center gap-8">
                <h1 className="text-2xl md:text-3xl font-bold text-netflix-red cursor-pointer" onClick={() => navigate('/home')}>NETFLIX</h1>
                <div className="hidden md:flex gap-4 text-sm font-light">
                    <span className="cursor-pointer hover:text-gray-300" onClick={() => navigate('/home')}>Home</span>
                    <span className="cursor-pointer hover:text-gray-300" onClick={() => navigate('/tvshows')}>TV Shows</span>
                    <span className="cursor-pointer hover:text-gray-300" onClick={() => navigate('/movies')}>Movies</span>
                    <span className="cursor-pointer hover:text-gray-300" onClick={() => navigate('/new')}>New & Popular</span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex items-center bg-black/40 border border-white/20 rounded px-2 py-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Titles, people, genres"
                        className="bg-transparent border-none outline-none text-sm ml-2 w-32 md:w-64 text-white"
                        value={searchTerm}
                        onChange={handleSearchChange}
                    />
                </div>

                <div className="group relative">
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                        alt="User"
                        className="h-8 w-8 rounded cursor-pointer"
                    />
                    <div className="absolute right-0 mt-2 w-48 bg-black/90 border border-white/10 rounded hidden group-hover:block p-2">
                        <div className="px-4 py-2 text-xs truncate border-b border-white/10 mb-2">{currentUser?.email}</div>
                        <button
                            onClick={handleLogout}
                            className="w-full text-left px-4 py-2 text-sm hover:underline"
                        >
                            Sign out of Netflix
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
