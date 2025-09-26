import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

// Layout
import Layout from './components/layout/Layout';
import ErrorBoundary from './error-boundaries/ErrorBoundary';

// Lazy loaded pages
import HomePage from './pages/HomePage';
import MoviesPage from './pages/MoviesPage';
import MovieDetailsPage from './pages/MovieDetailsPage';
import SearchPage from './pages/SearchPage';
import NotFoundPage from './pages/NotFoundPage';

// Loading components
import { PageLoader } from './components/ui/LoadingSpinner';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
      retry: (failureCount, error) => {
        // Don't retry on 4xx errors
        if (error?.response?.status >= 400 && error?.response?.status < 500) {
          return false;
        }
        return failureCount < 3;
      },
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: false,
    },
  },
});

// Error boundary wrapper for individual routes
const RouteErrorBoundary = ({ children }) => (
  <ErrorBoundary>
    <Suspense fallback={<PageLoader />}>
      {children}
    </Suspense>
  </ErrorBoundary>
);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="App">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Layout />}>
                {/* Home Route */}
                <Route 
                  index
                  element={
                    <RouteErrorBoundary>
                      <HomePage />
                    </RouteErrorBoundary>
                  } 
                />

                {/* Movies Routes */}
                <Route 
                  path="/movies" 
                  element={
                    <RouteErrorBoundary>
                      <MoviesPage />
                    </RouteErrorBoundary>
                  } 
                />

                {/* Movie Details Route */}
                <Route 
                  path="/movie/:id" 
                  element={
                    <RouteErrorBoundary>
                      <MovieDetailsPage />
                    </RouteErrorBoundary>
                  } 
                />

                {/* Search Route */}
                <Route 
                  path="/search" 
                  element={
                    <RouteErrorBoundary>
                      <SearchPage />
                    </RouteErrorBoundary>
                  } 
                />

                {/* Category Routes */}
                <Route 
                  path="/popular" 
                  element={
                    <RouteErrorBoundary>
                      <MoviesPage />
                    </RouteErrorBoundary>
                  } 
                />
                <Route 
                  path="/top-rated" 
                  element={
                    <RouteErrorBoundary>
                      <MoviesPage />
                    </RouteErrorBoundary>
                  } 
                />
                <Route 
                  path="/upcoming" 
                  element={
                    <RouteErrorBoundary>
                      <MoviesPage />
                    </RouteErrorBoundary>
                  } 
                />

                {/* 404 Route */}
                <Route 
                  path="*" 
                  element={
                    <RouteErrorBoundary>
                      <NotFoundPage />
                    </RouteErrorBoundary>
                  } 
                />
              </Route>
            </Routes>
          </ErrorBoundary>
        </div>
      </Router>
      
      {/* React Query DevTools - only in development */}
      {process.env.NODE_ENV === 'development' && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}

export default App;