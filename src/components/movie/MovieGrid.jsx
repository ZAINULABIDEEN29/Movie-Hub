import React from 'react';
import MovieCard from './MovieCard';
import { MovieGridSkeleton } from '../ui/LoadingSpinner';
import { APIError } from '../ui/ErrorMessage';

const MovieGrid = ({ 
  movies, 
  loading = false, 
  error = null, 
  onRetry = null,
  className = '',
  gridCols = 'auto',
  showSkeleton = true
}) => {
  // Responsive grid classes
  const getGridClasses = () => {
    if (gridCols !== 'auto') return gridCols;
    
    return 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6';
  };

  if (loading && showSkeleton) {
    return (
      <div className={className}>
        <MovieGridSkeleton count={20} />
      </div>
    );
  }

  if (error) {
    return (
      <div className={className}>
        <APIError error={error} onRetry={onRetry} />
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <div className={`${className} text-center py-12`}>
        <div className="text-gray-500">
          <h3 className="text-lg font-medium mb-2">No movies found</h3>
          <p className="text-sm">Try adjusting your search or filters.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${getGridClasses()} ${className}`}>
      {movies.map((movie) => (
        <MovieCard 
          key={movie.id} 
          movie={movie}
          className="animate-fade-in"
        />
      ))}
    </div>
  );
};

// Horizontal scrolling grid for carousels
export const HorizontalMovieGrid = ({ 
  movies, 
  loading = false, 
  error = null,
  title = '',
  className = ''
}) => {
  if (loading) {
    return (
      <div className={className}>
        {title && (
          <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
        )}
        <div className="flex space-x-4 overflow-x-auto pb-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex-shrink-0 w-48">
              <MovieCard 
                movie={{}} 
                className="opacity-0"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={className}>
        <APIError error={error} />
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      {title && (
        <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
      )}
      <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
        {movies.map((movie) => (
          <div key={movie.id} className="flex-shrink-0 w-48">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieGrid;
