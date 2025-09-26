import apiClient from './api';
import { ENDPOINTS, API_CONFIG } from '../constants/api';

export const movieService = {
  // Discover movies with various filters
  discoverMovies: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.DISCOVER_MOVIES, {
      params: {
        page: 1,
        sort_by: 'popularity.desc',
        include_adult: false,
        include_video: false,
        ...params
      }
    });
    return response.data;
  },

  // Search movies
  searchMovies: async (query, page = 1) => {
    const response = await apiClient.get(ENDPOINTS.SEARCH_MOVIES, {
      params: {
        query,
        page,
        include_adult: false
      }
    });
    return response.data;
  },

  // Get movie details
  getMovieDetails: async (movieId) => {
    const response = await apiClient.get(`${ENDPOINTS.MOVIE_DETAILS}/${movieId}`);
    return response.data;
  },

  // Get popular movies
  getPopularMovies: async (page = 1) => {
    const response = await apiClient.get(ENDPOINTS.POPULAR_MOVIES, {
      params: { page }
    });
    return response.data;
  },

  // Get top rated movies
  getTopRatedMovies: async (page = 1) => {
    const response = await apiClient.get(ENDPOINTS.TOP_RATED_MOVIES, {
      params: { page }
    });
    return response.data;
  },

  // Get upcoming movies
  getUpcomingMovies: async (page = 1) => {
    const response = await apiClient.get(ENDPOINTS.UPCOMING_MOVIES, {
      params: { page }
    });
    return response.data;
  },

  // Get now playing movies
  getNowPlayingMovies: async (page = 1) => {
    const response = await apiClient.get(ENDPOINTS.NOW_PLAYING, {
      params: { page }
    });
    return response.data;
  },

  // Get movie credits
  getMovieCredits: async (movieId) => {
    const response = await apiClient.get(`${ENDPOINTS.MOVIE_DETAILS}/${movieId}${ENDPOINTS.CREDITS}`);
    return response.data;
  },

  // Get movie videos
  getMovieVideos: async (movieId) => {
    const response = await apiClient.get(`${ENDPOINTS.MOVIE_DETAILS}/${movieId}${ENDPOINTS.VIDEOS}`);
    return response.data;
  },

  // Get movie reviews
  getMovieReviews: async (movieId, page = 1) => {
    const response = await apiClient.get(`${ENDPOINTS.MOVIE_DETAILS}/${movieId}${ENDPOINTS.REVIEWS}`, {
      params: { page }
    });
    return response.data;
  },

  // Get similar movies
  getSimilarMovies: async (movieId, page = 1) => {
    const response = await apiClient.get(`${ENDPOINTS.MOVIE_DETAILS}/${movieId}${ENDPOINTS.SIMILAR}`, {
      params: { page }
    });
    return response.data;
  },

  // Get recommended movies
  getRecommendedMovies: async (movieId, page = 1) => {
    const response = await apiClient.get(`${ENDPOINTS.MOVIE_DETAILS}/${movieId}${ENDPOINTS.RECOMMENDATIONS}`, {
      params: { page }
    });
    return response.data;
  },

  // Get genres
  getGenres: async () => {
    const response = await apiClient.get(ENDPOINTS.GENRES);
    return response.data;
  },

  // Get movies by genre
  getMoviesByGenre: async (genreId, page = 1) => {
    const response = await apiClient.get(ENDPOINTS.DISCOVER_MOVIES, {
      params: {
        with_genres: genreId,
        page,
        sort_by: 'popularity.desc'
      }
    });
    return response.data;
  }
};

// Utility functions for image URLs
export const getImageUrl = (path, size = 'original', type = 'poster') => {
  if (!path) return '/placeholder-movie.jpg';
  
  const sizeMap = {
    poster: API_CONFIG.IMAGE_SIZES.POSTER,
    backdrop: API_CONFIG.IMAGE_SIZES.BACKDROP,
    profile: API_CONFIG.IMAGE_SIZES.PROFILE
  };
  
  const sizeKey = sizeMap[type]?.[size.toUpperCase()] || size;
  return `${API_CONFIG.IMAGE_BASE_URL}/${sizeKey}${path}`;
};

export const getPosterUrl = (path, size = 'MEDIUM') => {
  return getImageUrl(path, size, 'poster');
};

export const getBackdropUrl = (path, size = 'LARGE') => {
  return getImageUrl(path, size, 'backdrop');
};

export const getProfileUrl = (path, size = 'MEDIUM') => {
  return getImageUrl(path, size, 'profile');
};
