import { useQuery } from '@tanstack/react-query';
import { movieService } from '../services/movieService';
import { QUERY_KEYS } from '../constants/api';

// Hook for discovering movies
export const useDiscoverMovies = (params = {}, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.MOVIES, 'discover', params],
    queryFn: () => movieService.discoverMovies(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    retry: 3,
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
    ...options
  });
};

// Hook for searching movies
export const useSearchMovies = (query, page = 1, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.SEARCH, query, page],
    queryFn: () => movieService.searchMovies(query, page),
    enabled: !!query && query.length >= 2,
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
    ...options
  });
};

// Hook for popular movies
export const usePopularMovies = (page = 1, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.POPULAR, page],
    queryFn: () => movieService.getPopularMovies(page),
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
    retry: 3,
    ...options
  });
};

// Hook for top rated movies
export const useTopRatedMovies = (page = 1, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.TOP_RATED, page],
    queryFn: () => movieService.getTopRatedMovies(page),
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
    retry: 3,
    ...options
  });
};

// Hook for upcoming movies
export const useUpcomingMovies = (page = 1, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.UPCOMING, page],
    queryFn: () => movieService.getUpcomingMovies(page),
    staleTime: 15 * 60 * 1000, // 15 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
    retry: 3,
    ...options
  });
};

// Hook for now playing movies
export const useNowPlayingMovies = (page = 1, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.NOW_PLAYING, page],
    queryFn: () => movieService.getNowPlayingMovies(page),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 15 * 60 * 1000, // 15 minutes
    retry: 3,
    ...options
  });
};

// Hook for movies by genre
export const useMoviesByGenre = (genreId, page = 1, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.MOVIES, 'genre', genreId, page],
    queryFn: () => movieService.getMoviesByGenre(genreId, page),
    enabled: !!genreId,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
    retry: 3,
    ...options
  });
};

// Hook for genres
export const useGenres = (options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.GENRES],
    queryFn: movieService.getGenres,
    staleTime: 60 * 60 * 1000, // 1 hour
    gcTime: 24 * 60 * 60 * 1000, // 24 hours
    retry: 3,
    ...options
  });
};
