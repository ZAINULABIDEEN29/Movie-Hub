import React, { useState } from 'react';
import { useDiscoverMovies, usePopularMovies, useTopRatedMovies, useUpcomingMovies } from '../hooks/useMovies';
import MovieCard, { FeaturedMovieCard } from '../components/movie/MovieCard';
import { HorizontalMovieGrid } from '../components/movie/MovieGrid';
import { PageLoader } from '../components/ui/LoadingSpinner';
import { APIError } from '../components/ui/ErrorMessage';

const HomePage = () => {
  const [featuredMovie, setFeaturedMovie] = useState(null);

  // Fetch different movie categories
  const {
    data: discoverData,
    isLoading: discoverLoading,
    error: discoverError
  } = useDiscoverMovies({ page: 1 });

  const {
    data: popularData,
    isLoading: popularLoading,
    error: popularError
  } = usePopularMovies(1);

  const {
    data: topRatedData,
    isLoading: topRatedLoading,
    error: topRatedError
  } = useTopRatedMovies(1);

  const {
    data: upcomingData,
    isLoading: upcomingLoading,
    error: upcomingError
  } = useUpcomingMovies(1);

  // Set featured movie when discover data loads
  React.useEffect(() => {
    if (discoverData?.results?.length > 0) {
      setFeaturedMovie(discoverData.results[0]);
    }
  }, [discoverData]);

  if (discoverLoading) {
    return <PageLoader text="Loading featured content..." />;
  }

  if (discoverError) {
    return (
      <div className="container mx-auto px-4 py-8">
        <APIError error={discoverError} />
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Hero Section - Featured Movie */}
      {featuredMovie && (
        <section className="relative">
          <div className="container mx-auto px-4 py-8">
            <FeaturedMovieCard 
              movie={featuredMovie} 
              className="w-full"
            />
          </div>
        </section>
      )}

      {/* Popular Movies */}
      <section className="container mx-auto px-4">
        <HorizontalMovieGrid
          movies={popularData?.results}
          loading={popularLoading}
          error={popularError}
          title="Popular Movies"
          className="mb-8"
        />
      </section>

      {/* Top Rated Movies */}
      <section className="container mx-auto px-4">
        <HorizontalMovieGrid
          movies={topRatedData?.results}
          loading={topRatedLoading}
          error={topRatedError}
          title="Top Rated Movies"
          className="mb-8"
        />
      </section>

      {/* Upcoming Movies */}
      <section className="container mx-auto px-4">
        <HorizontalMovieGrid
          movies={upcomingData?.results}
          loading={upcomingLoading}
          error={upcomingError}
          title="Upcoming Movies"
          className="mb-8"
        />
      </section>

      {/* Latest Movies Grid */}
      <section className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">Latest Movies</h2>
          <p className="text-gray-300">Discover the newest releases and trending films</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {discoverData?.results?.slice(1, 21).map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
