import { useQuery } from '@tanstack/react-query';
import { movieService } from '../services/movieService';
import { QUERY_KEYS } from '../constants/api';

// Hook for movie details
export const useMovieDetails = (movieId, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.MOVIE_DETAILS, movieId],
    queryFn: () => movieService.getMovieDetails(movieId),
    enabled: !!movieId,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
    retry: 3,
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
    ...options
  });
};

// Hook for movie credits
export const useMovieCredits = (movieId, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.CREDITS, movieId],
    queryFn: () => movieService.getMovieCredits(movieId),
    enabled: !!movieId,
    staleTime: 15 * 60 * 1000, // 15 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
    retry: 2,
    ...options
  });
};

// Hook for movie videos
export const useMovieVideos = (movieId, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.VIDEOS, movieId],
    queryFn: () => movieService.getMovieVideos(movieId),
    enabled: !!movieId,
    staleTime: 30 * 60 * 1000, // 30 minutes
    gcTime: 2 * 60 * 60 * 1000, // 2 hours
    retry: 2,
    ...options
  });
};

// Hook for movie reviews
export const useMovieReviews = (movieId, page = 1, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.REVIEWS, movieId, page],
    queryFn: () => movieService.getMovieReviews(movieId, page),
    enabled: !!movieId,
    staleTime: 15 * 60 * 1000, // 15 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
    retry: 2,
    ...options
  });
};

// Hook for similar movies
export const useSimilarMovies = (movieId, page = 1, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.SIMILAR, movieId, page],
    queryFn: () => movieService.getSimilarMovies(movieId, page),
    enabled: !!movieId,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
    retry: 2,
    ...options
  });
};

// Hook for recommended movies
export const useRecommendedMovies = (movieId, page = 1, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.RECOMMENDATIONS, movieId, page],
    queryFn: () => movieService.getRecommendedMovies(movieId, page),
    enabled: !!movieId,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
    retry: 2,
    ...options
  });
};

// Combined hook for all movie details data
export const useMovieDetailsData = (movieId, options = {}) => {
  const details = useMovieDetails(movieId, options);
  const credits = useMovieCredits(movieId, options);
  const videos = useMovieVideos(movieId, options);
  const reviews = useMovieReviews(movieId, 1, options);
  const similar = useSimilarMovies(movieId, 1, options);
  const recommendations = useRecommendedMovies(movieId, 1, options);

  return {
    details,
    credits,
    videos,
    reviews,
    similar,
    recommendations,
    isLoading: details.isLoading || credits.isLoading || videos.isLoading,
    isError: details.isError || credits.isError || videos.isError,
    error: details.error || credits.error || videos.error
  };
};
