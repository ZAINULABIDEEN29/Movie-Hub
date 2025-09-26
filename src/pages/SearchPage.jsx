import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSearchMovies } from '../hooks/useMovies';
import MovieGrid from '../components/movie/MovieGrid';
import  SearchBar  from '../components/movie/SearchBar';
import { PageLoader } from '../components/ui/LoadingSpinner';
import { APIError } from '../components/ui/ErrorMessage';
import { useDebounce } from '../hooks/useDebounce';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [currentPage, setCurrentPage] = useState(1);
  
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const {
    data: searchData,
    isLoading: searchLoading,
    error: searchError,
    refetch: refetchSearch
  } = useSearchMovies(debouncedSearchTerm, currentPage, {
    enabled: debouncedSearchTerm.length >= 2
  });

  // Debug logging
  React.useEffect(() => {
    console.log('Search Debug:', {
      searchTerm,
      debouncedSearchTerm,
      searchData,
      searchLoading,
      searchError,
      currentPage
    });
  }, [searchTerm, debouncedSearchTerm, searchData, searchLoading, searchError, currentPage]);

  // Update URL when search term changes
  React.useEffect(() => {
    if (debouncedSearchTerm) {
      setSearchParams({ q: debouncedSearchTerm, page: currentPage });
    } else {
      setSearchParams({});
    }
  }, [debouncedSearchTerm, currentPage, setSearchParams]);

  const handleSearch = (query) => {
    setSearchTerm(query);
    setCurrentPage(1);
  };

  // Handle initial search from URL
  React.useEffect(() => {
    const urlQuery = searchParams.get('q');
    if (urlQuery && urlQuery !== searchTerm) {
      setSearchTerm(urlQuery);
    }
  }, [searchParams, searchTerm]);

  // Test search function
  const testSearch = () => {
    setSearchTerm('batman');
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = searchData?.total_pages || 0;
  const totalResults = searchData?.total_results || 0;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Search Movies</h1>
        <p className="text-gray-300 text-lg">
          Find your favorite movies from our vast collection
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search for movies..."
          className="max-w-2xl"
          autoFocus
        />
        
        {/* Debug Info */}
        {process.env.NODE_ENV === 'development' && (
          <div className="mt-4 p-4 bg-black/20 rounded-lg text-white text-sm">
            <p><strong>Debug Info:</strong></p>
            <p>Search Term: "{searchTerm}"</p>
            <p>Debounced Term: "{debouncedSearchTerm}"</p>
            <p>Loading: {searchLoading ? 'Yes' : 'No'}</p>
            <p>Error: {searchError ? 'Yes' : 'No'}</p>
            <p>Results: {searchData?.results?.length || 0} movies</p>
            <button 
              onClick={testSearch}
              className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-xs"
            >
              Test Search "batman"
            </button>
          </div>
        )}
      </div>

      {/* Search Results */}
      {debouncedSearchTerm && (
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Search Results for "{debouncedSearchTerm}"
              </h2>
              <p className="text-gray-300">
                {totalResults > 0 ? `${totalResults.toLocaleString()} movies found` : 'No movies found'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {searchLoading && debouncedSearchTerm.length >= 2 && (
        <PageLoader text="Searching movies..." />
      )}

      {/* Error State */}
      {searchError && (
        <div className="mb-8">
          <APIError error={searchError} onRetry={refetchSearch} />
          {/* Additional error details for debugging */}
          <div className="mt-4 p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
            <p className="text-red-300 text-sm">
              <strong>Error Details:</strong> {searchError?.message || 'Unknown error'}
            </p>
            {searchError?.response?.data && (
              <pre className="mt-2 text-xs text-red-200 overflow-auto">
                {JSON.stringify(searchError.response.data, null, 2)}
              </pre>
            )}
          </div>
        </div>
      )}

      {/* No Search Query */}
      {!debouncedSearchTerm && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <h3 className="text-xl font-medium text-white mb-2">Start your search</h3>
            <p className="text-gray-400">Enter a movie title to begin searching</p>
          </div>
        </div>
      )}

      {/* Search Results */}
      {debouncedSearchTerm && debouncedSearchTerm.length >= 2 && (
        <>
          <MovieGrid
            movies={searchData?.results}
            loading={searchLoading}
            error={searchError}
            onRetry={refetchSearch}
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
        </>
      )}

      {/* Search Suggestions */}
      {debouncedSearchTerm && debouncedSearchTerm.length < 2 && (
        <div className="text-center py-8">
          <p className="text-gray-400">
            Please enter at least 2 characters to search
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
