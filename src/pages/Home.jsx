import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import MovieRow from '../components/MovieRow';
import MovieDetailsModal from '../components/MovieDetailsModal';
import { searchMovies, getMovieDetails } from '../services/omdbService';

const Home = ({ category }) => {
    const [rows, setRows] = useState({
        trending: [],
        action: [],
        horror: [],
        comedy: [],
        search: []
    });
    const [isSearching, setIsSearching] = useState(false);
    const [loading, setLoading] = useState(true);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);

    const [searchQuery, setSearchQuery] = useState('');

    const fetchCategory = useCallback(async (query, key) => {
        try {
            const data = await searchMovies(query);
            if (data.Search) {
                setRows(prev => ({ ...prev, [key]: data.Search }));
            }
        } catch (error) {
            console.error(`Error fetching ${key}:`, error);
        }
    }, []);

    useEffect(() => {
        const fetchInitialData = async () => {
            setLoading(true);

            let queries = {
                trending: 'Batman',
                action: 'Action',
                horror: 'Horror',
                comedy: 'Comedy'
            };

            if (category === 'tv') {
                queries = {
                    trending: 'Breaking Bad',
                    action: 'Game of Thrones',
                    horror: 'The Walking Dead',
                    comedy: 'Friends'
                };
            } else if (category === 'movies') {
                queries = {
                    trending: 'Avengers',
                    action: 'John Wick',
                    horror: 'Conjuring',
                    comedy: 'Superbad'
                };
            } else if (category === 'new') {
                queries = {
                    trending: '2024',
                    action: '2025',
                    horror: '2024',
                    comedy: '2025'
                };
            }

            await Promise.all([
                fetchCategory(queries.trending, 'trending'),
                fetchCategory(queries.action, 'action'),
                fetchCategory(queries.horror, 'horror'),
                fetchCategory(queries.comedy, 'comedy')
            ]);
            setLoading(false);
        };

        fetchInitialData();
    }, [fetchCategory, category]);

    // Handle debounced search
    useEffect(() => {
        if (searchQuery.trim().length > 2) {
            setIsSearching(true);
            const timer = setTimeout(async () => {
                try {
                    const data = await searchMovies(searchQuery);
                    if (data.Search) {
                        setRows(prev => ({ ...prev, search: data.Search }));
                    } else {
                        setRows(prev => ({ ...prev, search: [] }));
                    }
                } catch (error) {
                    console.error('Search error:', error);
                }
            }, 500);
            return () => clearTimeout(timer);
        } else {
            setIsSearching(false);
            setRows(prev => ({ ...prev, search: [] }));
        }
    }, [searchQuery]);

    const handleMovieClick = async (id) => {
        try {
            const details = await getMovieDetails(id);
            setSelectedMovie(details);
            setModalOpen(true);
        } catch (error) {
            console.error('Error fetching details:', error);
        }
    };

    return (
        <div className="min-h-screen bg-netflix-black text-white pb-20">
            <Navbar onSearch={setSearchQuery} />

            {/* Hero Section */}
            <div className="relative h-[80vh] w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-black/50 z-10" />
                <img
                    src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=2000"
                    alt="Hero"
                    className="w-full h-full object-cover"
                />
                <div className="absolute bottom-[20%] left-4 md:left-12 z-20 max-w-xl">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">Featured Title</h1>
                    <p className="text-lg md:text-xl mb-6 drop-shadow-md line-clamp-3">
                        Exploration of deep space and the mysteries of the universe. Join the crew on an unforgettable journey beyond the stars.
                    </p>
                    <div className="flex gap-4">
                        <button className="flex items-center gap-2 bg-white text-black px-8 py-2 rounded font-bold hover:bg-gray-200 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                            Play
                        </button>
                        <button className="flex items-center gap-2 bg-gray-500/70 text-white px-8 py-2 rounded font-bold hover:bg-gray-500/50 transition-colors backdrop-blur-md">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            More Info
                        </button>
                    </div>
                </div>
            </div>

            <div className="relative z-30 -mt-32">
                {isSearching ? (
                    <div className="pt-20">
                        <h2 className="text-2xl font-bold mb-8 px-4 md:px-12">Search Results</h2>
                        {rows.search.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8 px-4 md:px-12">
                                {rows.search.map(movie => (
                                    <div key={movie.imdbID} className="flex justify-center">
                                        <div
                                            className="w-full max-w-[220px] aspect-[2/3] transform transition-transform hover:scale-110 cursor-pointer"
                                            onClick={() => handleMovieClick(movie.imdbID)}
                                        >
                                            <img
                                                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                                                alt={movie.Title}
                                                className="w-full h-full object-cover rounded-sm shadow-xl"
                                            />
                                            <p className="mt-2 text-sm font-semibold truncate">{movie.Title}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="px-12 text-gray-400">No movies found for your search.</p>
                        )}
                    </div>
                ) : (
                    <div className="flex flex-col gap-8">
                        <MovieRow title="Trending Now" movies={rows.trending} onMovieClick={handleMovieClick} />
                        <MovieRow title="Action Packed" movies={rows.action} onMovieClick={handleMovieClick} />
                        <MovieRow title="Spooky Favorites" movies={rows.horror} onMovieClick={handleMovieClick} />
                        <MovieRow title="Laughter Guaranteed" movies={rows.comedy} onMovieClick={handleMovieClick} />
                    </div>
                )}
            </div>

            {modalOpen && (
                <MovieDetailsModal
                    movie={selectedMovie}
                    onClose={() => setModalOpen(false)}
                />
            )}

            {loading && !isSearching && (
                <div className="fixed inset-0 bg-netflix-black z-[100] flex items-center justify-center">
                    <div className="w-16 h-16 border-4 border-netflix-red border-t-transparent rounded-full animate-spin" />
                </div>
            )}
        </div>
    );
};

export default Home;
