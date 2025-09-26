export const API_CONFIG = {
  BASE_URL: 'https://api.themoviedb.org/3',
  API_KEY: '6a27c526219c28dfc6a40a657ad72128',
  IMAGE_BASE_URL: 'https://image.tmdb.org/t/p',
  IMAGE_SIZES: {
    BACKDROP: {
      SMALL: 'w300',
      MEDIUM: 'w780',
      LARGE: 'w1280',
      ORIGINAL: 'original'
    },
    POSTER: {
      SMALL: 'w185',
      MEDIUM: 'w342',
      LARGE: 'w500',
      ORIGINAL: 'original'
    },
    PROFILE: {
      SMALL: 'w45',
      MEDIUM: 'w185',
      LARGE: 'h632',
      ORIGINAL: 'original'
    }
  }
};

export const ENDPOINTS = {
  DISCOVER_MOVIES: '/discover/movie',
  SEARCH_MOVIES: '/search/movie',
  MOVIE_DETAILS: '/movie',
  POPULAR_MOVIES: '/movie/popular',
  TOP_RATED_MOVIES: '/movie/top_rated',
  UPCOMING_MOVIES: '/movie/upcoming',
  NOW_PLAYING: '/movie/now_playing',
  GENRES: '/genre/movie/list',
  CREDITS: '/credits',
  VIDEOS: '/videos',
  REVIEWS: '/reviews',
  SIMILAR: '/similar',
  RECOMMENDATIONS: '/recommendations'
};

export const QUERY_KEYS = {
  MOVIES: 'movies',
  MOVIE_DETAILS: 'movieDetails',
  SEARCH: 'search',
  GENRES: 'genres',
  CREDITS: 'credits',
  VIDEOS: 'videos',
  REVIEWS: 'reviews',
  SIMILAR: 'similar',
  RECOMMENDATIONS: 'recommendations',
  POPULAR: 'popular',
  TOP_RATED: 'topRated',
  UPCOMING: 'upcoming',
  NOW_PLAYING: 'nowPlaying'
};
