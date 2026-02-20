import React from 'react';

const MovieCard = ({ movie, onClick }) => {
    // OMDB returns "N/A" for missing posters
    const posterUrl = movie.Poster !== 'N/A'
        ? movie.Poster
        : 'https://via.placeholder.com/300x450?text=No+Poster';

    return (
        <div
            className="relative flex-none w-[160px] md:w-[220px] aspect-[2/3] rounded-sm overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-110 hover:z-10 shadow-lg"
            onClick={() => onClick(movie.imdbID)}
        >
            <img
                src={posterUrl}
                alt={movie.Title}
                className="w-full h-full object-cover"
                loading="lazy"
            />
            <div className="absolute inset-0 bg-black/20 hover:bg-transparent transition-colors duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/90 to-transparent">
                <p className="text-xs font-bold truncate">{movie.Title}</p>
                <p className="text-[10px] text-gray-400">{movie.Year}</p>
            </div>
        </div>
    );
};

export default MovieCard;
