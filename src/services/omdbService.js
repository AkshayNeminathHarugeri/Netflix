import axios from 'axios';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

const omdbApi = axios.create({
    baseURL: BASE_URL,
    params: {
        apikey: API_KEY,
    },
});

export const searchMovies = async (query, page = 1) => {
    try {
        const response = await omdbApi.get('', {
            params: {
                s: query,
                page,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error searching movies:', error);
        throw error;
    }
};

export const getMovieDetails = async (id) => {
    try {
        const response = await omdbApi.get('', {
            params: {
                i: id,
                plot: 'full',
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching movie details:', error);
        throw error;
    }
};

export default omdbApi;
