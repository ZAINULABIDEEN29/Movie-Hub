import React from 'react';
import { Star, Calendar, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getPosterUrl, getBackdropUrl } from '../../services/movieService';
import { formatDateShort, formatVoteAverage, getRatingColor, truncateText } from '../../utils/formatters';

const MovieCard = ({ 
  movie, 
  className = '',
  showBackdrop = false,
  size = 'medium'
}) => {
  const {
    id,
    title,
    poster_path,
    backdrop_path,
    release_date,
    vote_average,
    overview,
    genre_ids
  } = movie;

  const imageUrl = showBackdrop 
    ? getBackdropUrl(backdrop_path, 'MEDIUM')
    : getPosterUrl(poster_path, 'MEDIUM');

  const cardSizes = {
    small: 'h-80',
    medium: 'h-96',
    large: 'h-[28rem]'
  };

  return (
    <Link 
      to={`/movie/${id}`}
      className={`group block ${className} cursor-pointer`}
    >
      <div className={`relative bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 ${cardSizes[size]}`}>
        {/* Image */}
        <div className="relative h-3/4 overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
            onError={(e) => {
              e.target.src = '/placeholder-movie.jpg';
            }}
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-white text-sm line-clamp-2">
                {truncateText(overview, 80)}
              </p>
            </div>
          </div>

          {/* Play Button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
              <Play className="w-6 h-6 text-white fill-white" />
            </div>
          </div>

          {/* Rating Badge */}
          {vote_average > 0 && (
            <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-white text-xs font-medium">
                {vote_average.toFixed(1)}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 h-1/4 flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 mb-1 group-hover:text-red-600 transition-colors">
              {title}
            </h3>
            
            {release_date && (
              <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                <Calendar className="w-3 h-3" />
                <span>{formatDateShort(release_date)}</span>
              </div>
            )}
          </div>

          {/* Rating */}
          {vote_average > 0 && (
            <div className="flex items-center justify-between">
              <div className={`flex items-center gap-1 text-xs ${getRatingColor(vote_average)}`}>
                <Star className="w-3 h-3 fill-current" />
                <span className="font-medium">
                  {formatVoteAverage(vote_average)}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

// Featured Movie Card (Larger variant)
export const FeaturedMovieCard = ({ movie, className = '' }) => {
  const { id, title, backdrop_path, overview, vote_average, release_date } = movie;
  
  return (
    <Link to={`/movie/${id}`} className={`block ${className} cursor-pointer`}>
      <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl group">
        <img
          src={getBackdropUrl(backdrop_path, 'LARGE')}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        
        {/* Content */}
        <div className="absolute inset-0 flex items-center p-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-white mb-4 group-hover:text-red-400 transition-colors">
              {title}
            </h2>
            
            <p className="text-gray-200 text-lg mb-6 line-clamp-3">
              {truncateText(overview, 150)}
            </p>
            
            <div className="flex items-center gap-6">
              {vote_average > 0 && (
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-white font-semibold">
                    {vote_average.toFixed(1)}
                  </span>
                </div>
              )}
              
              {release_date && (
                <div className="text-gray-300">
                  {formatDateShort(release_date)}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
