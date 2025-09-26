export const ROUTES = {
  HOME: '/',
  MOVIES: '/movies',
  MOVIE_DETAILS: '/movie/:id',
  SEARCH: '/search',
  FAVORITES: '/favorites',
  WATCHLIST: '/watchlist',
  GENRES: '/genres/:genreId',
  NOT_FOUND: '/404'
};

export const getMovieDetailsRoute = (id) => `/movie/${id}`;
export const getGenreRoute = (genreId) => `/genres/${genreId}`;
