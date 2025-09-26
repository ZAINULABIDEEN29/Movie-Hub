import React from 'react';
import { useParams } from 'react-router-dom';
import { Star, Calendar, Clock, Users, Play, Plus, Share2, Heart } from 'lucide-react';
import { useMovieDetailsData } from '../hooks/useMovieDetails';
import { getBackdropUrl, getPosterUrl, getProfileUrl } from '../services/movieService';
import { formatCurrency, formatRuntime, formatDate, formatGenres, formatVoteAverage, getRatingColor } from '../utils/formatters';
import MovieGrid from '../components/movie/MovieGrid';
import { PageLoader } from '../components/ui/LoadingSpinner';
import { APIError } from '../components/ui/ErrorMessage';

const MovieDetailsPage = () => {
  const { id } = useParams();
  
  const {
    details,
    credits,
    videos,
    reviews,
    similar,
    recommendations,
    isLoading,
    isError,
    error
  } = useMovieDetailsData(id);

  if (isLoading) {
    return <PageLoader text="Loading movie details..." />;
  }

  if (isError || !details.data) {
    return (
      <div className="container mx-auto px-4 py-8">
        <APIError error={error} />
      </div>
    );
  }

  const movie = details.data;
  const cast = credits.data?.cast?.slice(0, 10) || [];
  const crew = credits.data?.crew || [];
  const trailer = videos.data?.results?.find(video => video.type === 'Trailer');
  const director = crew.find(person => person.job === 'Director');

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-screen">
        {/* Backdrop Image */}
        <div className="absolute inset-0">
          <img
            src={getBackdropUrl(movie.backdrop_path, 'ORIGINAL')}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              {/* Poster */}
              <div className="lg:col-span-1 flex justify-center lg:justify-start">
                <div className="w-80 h-[32rem] rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={getPosterUrl(movie.poster_path, 'LARGE')}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Movie Info */}
              <div className="lg:col-span-2 text-white">
                <h1 className="text-5xl font-bold mb-4">{movie.title}</h1>
                
                {movie.tagline && (
                  <p className="text-xl text-gray-300 mb-6 italic">"{movie.tagline}"</p>
                )}

                {/* Rating and Basic Info */}
                <div className="flex flex-wrap items-center gap-6 mb-6">
                  {movie.vote_average > 0 && (
                    <div className={`flex items-center gap-2 ${getRatingColor(movie.vote_average)}`}>
                      <Star className="w-6 h-6 fill-current" />
                      <span className="text-2xl font-bold">
                        {formatVoteAverage(movie.vote_average)}
                      </span>
                    </div>
                  )}
                  
                  {movie.release_date && (
                    <div className="flex items-center gap-2 text-gray-300">
                      <Calendar className="w-5 h-5" />
                      <span>{formatDate(movie.release_date)}</span>
                    </div>
                  )}
                  
                  {movie.runtime && (
                    <div className="flex items-center gap-2 text-gray-300">
                      <Clock className="w-5 h-5" />
                      <span>{formatRuntime(movie.runtime)}</span>
                    </div>
                  )}
                </div>

                {/* Genres */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {movie.genres?.map((genre) => (
                      <span
                        key={genre.id}
                        className="px-3 py-1 bg-red-600/20 text-red-300 rounded-full text-sm border border-red-500/30"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Overview */}
                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  {movie.overview}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <button className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 font-medium">
                    <Play className="w-5 h-5" />
                    Watch Trailer
                  </button>
                  
                  <button className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors duration-200 font-medium">
                    <Plus className="w-5 h-5" />
                    Add to Watchlist
                  </button>
                  
                  <button className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors duration-200 font-medium">
                    <Heart className="w-5 h-5" />
                    Add to Favorites
                  </button>
                  
                  <button className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors duration-200 font-medium">
                    <Share2 className="w-5 h-5" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Movie Details */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Cast */}
            {cast.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold text-white mb-6">Cast</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                  {cast.map((actor) => (
                    <div key={actor.id} className="text-center">
                      <div className="w-24 h-24 mx-auto mb-3 rounded-full overflow-hidden">
                        <img
                          src={getProfileUrl(actor.profile_path, 'MEDIUM')}
                          alt={actor.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = '/placeholder-actor.jpg';
                          }}
                        />
                      </div>
                      <h3 className="text-white font-medium text-sm">{actor.name}</h3>
                      <p className="text-gray-400 text-xs">{actor.character}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Similar Movies */}
            {similar.data?.results && (
              <section>
                <h2 className="text-3xl font-bold text-white mb-6">Similar Movies</h2>
                <MovieGrid
                  movies={similar.data.results}
                  gridCols="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                />
              </section>
            )}

            {/* Recommended Movies */}
            {recommendations.data?.results && (
              <section>
                <h2 className="text-3xl font-bold text-white mb-6">Recommended Movies</h2>
                <MovieGrid
                  movies={recommendations.data.results}
                  gridCols="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                />
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Movie Info */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Movie Info</h3>
              
              <div className="space-y-4">
                {director && (
                  <div>
                    <h4 className="text-gray-400 text-sm">Director</h4>
                    <p className="text-white">{director.name}</p>
                  </div>
                )}
                
                {movie.budget > 0 && (
                  <div>
                    <h4 className="text-gray-400 text-sm">Budget</h4>
                    <p className="text-white">{formatCurrency(movie.budget)}</p>
                  </div>
                )}
                
                {movie.revenue > 0 && (
                  <div>
                    <h4 className="text-gray-400 text-sm">Revenue</h4>
                    <p className="text-white">{formatCurrency(movie.revenue)}</p>
                  </div>
                )}
                
                {movie.original_language && (
                  <div>
                    <h4 className="text-gray-400 text-sm">Original Language</h4>
                    <p className="text-white">{movie.original_language.toUpperCase()}</p>
                  </div>
                )}
                
                {movie.status && (
                  <div>
                    <h4 className="text-gray-400 text-sm">Status</h4>
                    <p className="text-white">{movie.status}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Production Companies */}
            {movie.production_companies?.length > 0 && (
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Production</h3>
                <div className="space-y-2">
                  {movie.production_companies.map((company) => (
                    <p key={company.id} className="text-gray-300 text-sm">
                      {company.name}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;
