import React from 'react';

const MovieDetailsModal = ({ movie, onClose }) => {
    if (!movie) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full hover:bg-black/80 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="flex flex-col md:flex-row h-full">
                    <div className="w-full md:w-1/3 aspect-[2/3] relative">
                        <img
                            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600?text=No+Poster'}
                            alt={movie.Title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-netflix-dark to-transparent">
                            <button className="flex items-center gap-2 bg-white text-black px-8 py-2 rounded font-bold hover:bg-gray-200 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                Play
                            </button>
                        </div>
                    </div>

                    <div className="w-full md:w-2/3 p-8 overflow-y-auto">
                        <h2 className="text-4xl font-bold mb-2">{movie.Title}</h2>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-6">
                            <span className="text-green-500 font-bold">{movie.imdbRating} Rating</span>
                            <span>{movie.Year}</span>
                            <span className="border border-gray-600 px-2 rounded">{movie.Rated}</span>
                            <span>{movie.Runtime}</span>
                            <span>{movie.Type}</span>
                        </div>

                        <div className="mb-8">
                            <p className="text-lg leading-relaxed">{movie.Plot}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div>
                                <span className="text-gray-500">Cast: </span>
                                <span>{movie.Actors}</span>
                            </div>
                            <div>
                                <span className="text-gray-500">Director: </span>
                                <span>{movie.Director}</span>
                            </div>
                            <div>
                                <span className="text-gray-500">Genres: </span>
                                <span>{movie.Genre}</span>
                            </div>
                            <div>
                                <span className="text-gray-500">Released: </span>
                                <span>{movie.Released}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetailsModal;
