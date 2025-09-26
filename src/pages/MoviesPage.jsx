import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useDiscoverMovies, usePopularMovies, useTopRatedMovies, useUpcomingMovies, useGenres } from '../hooks/useMovies';
import MovieGrid from '../components/movie/MovieGrid';
import { AdvancedSearchBar } from '../components/movie/SearchBar';
import { PageLoader } from '../components/ui/LoadingSpinner';
import { APIError } from '../components/ui/ErrorMessage';
import { formatGenres } from '../utils/formatters';

const MoviesPage = () => {
  const location = useLocation();
  const [filters, setFilters] = useState({
    page: 1,
    sort_by: 'popularity.desc'
  });
  const [searchQuery, setSearchQuery] = useState('');

  // Determine which hook to use based on current route
  const getRouteInfo = () => {
    const path = location.pathname;
    switch (path) {
      case '/popular':
        return { type: 'popular', title: 'Popular Movies', description: 'The most popular movies right now' };
      case '/top-rated':
        return { type: 'top-rated', title: 'Top Rated Movies', description: 'Highest rated movies of all time' };
      case '/upcoming':
        return { type: 'upcoming', title: 'Upcoming Movies', description: 'Movies coming to theaters soon' };
      case '/movies':
        return { type: 'discover', title: 'All Movies', description: 'Discover thousands of movies from our comprehensive database' };
      default:
        return { type: 'discover', title: 'Movies', description: 'Discover movies from our comprehensive database' };
    }
  };

  const routeInfo = getRouteInfo();
  const currentPage = filters.page || 1;

  // Use different hooks based on route
  const discoverQuery = useDiscoverMovies(filters, { enabled: routeInfo.type === 'discover' });
  const popularQuery = usePopularMovies(currentPage, { enabled: routeInfo.type === 'popular' });
  const topRatedQuery = useTopRatedMovies(currentPage, { enabled: routeInfo.type === 'top-rated' });
  const upcomingQuery = useUpcomingMovies(currentPage, { enabled: routeInfo.type === 'upcoming' });

  // Get the active query based on route
  const getActiveQuery = () => {
    switch (routeInfo.type) {
      case 'popular':
        return popularQuery;
      case 'top-rated':
        return topRatedQuery;
      case 'upcoming':
        return upcomingQuery;
      default:
        return discoverQuery;
    }
  };

  const {
    data: moviesData,
    isLoading: moviesLoading,
    error: moviesError,
    refetch: refetchMovies
  } = getActiveQuery();

  const {
    data: genresData,
    isLoading: genresLoading
  } = useGenres();

  // Reset page when route changes
  React.useEffect(() => {
    setFilters(prev => ({
      ...prev,
      page: 1
    }));
  }, [location.pathname]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setFilters(prev => ({
      ...prev,
      page: 1,
      ...(query && { query })
    }));
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({
      ...prev,
      page: 1,
      ...newFilters
    }));
  };

  const handlePageChange = (newPage) => {
    if (routeInfo.type === 'discover') {
      setFilters(prev => ({
        ...prev,
        page: newPage
      }));
    } else {
      // For other routes, we need to trigger a refetch with new page
      setFilters(prev => ({
        ...prev,
        page: newPage
      }));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (moviesLoading && !moviesData) {
    return <PageLoader text="Loading movies..." />;
  }

  if (moviesError) {
    return (
      <div className="container mx-auto px-4 py-8">
        <APIError error={moviesError} onRetry={refetchMovies} />
      </div>
    );
  }

  const totalPages = moviesData?.total_pages || 1;

  return (
    <div key={location.pathname} className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">{routeInfo.title}</h1>
        <p className="text-gray-300 text-lg">
          {routeInfo.description}
        </p>
      </div>

      {/* Search and Filters - Only show for discover route */}
      {routeInfo.type === 'discover' && (
        <div className="mb-8">
          <AdvancedSearchBar
            onSearch={handleSearch}
            onFilterChange={handleFilterChange}
            filters={filters}
            className="mb-6"
          />
        </div>
      )}

      {/* Results Info */}
      {moviesData && (
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-semibold text-white">
                {searchQuery ? `Results for "${searchQuery}"` : 'All Movies'}
              </h2>
              <p className="text-gray-300">
                {moviesData.total_results?.toLocaleString()} movies found
              </p>
            </div>
            
            {filters.sort_by && (
              <div className="text-sm text-gray-400">
                Sorted by: {filters.sort_by.replace('.desc', '').replace('.asc', '').replace('_', ' ')}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Movies Grid */}
      <MovieGrid
        movies={moviesData?.results}
        loading={moviesLoading}
        error={moviesError}
        onRetry={refetchMovies}
        className="mb-8"
      />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-8">
          {/* Previous Button */}
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            Previous
          </button>

          {/* Page Numbers */}
          <div className="flex space-x-2">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = Math.max(1, currentPage - 2) + i;
              if (pageNum > totalPages) return null;
              
              return (
                <button
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
                    pageNum === currentPage
                      ? 'bg-red-600 text-white'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>

          {/* Next Button */}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default MoviesPage;
