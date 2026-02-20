import React, { useRef } from 'react';
import MovieCard from './MovieCard';

const MovieRow = ({ title, movies, onMovieClick }) => {
    const rowRef = useRef(null);

    const slide = (direction) => {
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current;
            const scrollTo = direction === 'left'
                ? scrollLeft - clientWidth / 2
                : scrollLeft + clientWidth / 2;

            rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    if (!movies || movies.length === 0) return null;

    return (
        <div className="mb-8 group">
            <h2 className="text-lg md:text-2xl font-bold mb-4 px-4 md:px-12 group-hover:text-white transition-colors">
                {title}
            </h2>

            <div className="relative">
                <button
                    className="absolute left-0 top-0 bottom-0 z-40 bg-black/50 w-12 hidden group-hover:flex items-center justify-center hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100"
                    onClick={() => slide('left')}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                <div
                    ref={rowRef}
                    className="flex gap-2 overflow-x-auto overflow-y-hidden scrollbar-hide px-4 md:px-12 pb-4"
                >
                    {movies.map((movie) => (
                        <MovieCard
                            key={movie.imdbID}
                            movie={movie}
                            onClick={onMovieClick}
                        />
                    ))}
                </div>

                <button
                    className="absolute right-0 top-0 bottom-0 z-40 bg-black/50 w-12 hidden group-hover:flex items-center justify-center hover:bg-black/80 transition-all opacity-0 group-hover:opacity-100"
                    onClick={() => slide('right')}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default MovieRow;
