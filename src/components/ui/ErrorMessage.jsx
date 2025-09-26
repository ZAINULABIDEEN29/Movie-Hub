import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  onRetry,
  className = '',
  variant = 'default'
}) => {
  const variants = {
    default: 'bg-red-50 border-red-200 text-red-800',
    card: 'bg-white border border-red-200 text-red-800 rounded-lg shadow-md',
    inline: 'bg-red-100 text-red-800 rounded-md'
  };
  
  const iconVariants = {
    default: 'text-red-400',
    card: 'text-red-500',
    inline: 'text-red-600'
  };
  
  return (
    <div className={`p-4 border ${variants[variant]} ${className}`}>
      <div className="flex items-start">
        <AlertCircle className={`w-5 h-5 mt-0.5 mr-3 flex-shrink-0 ${iconVariants[variant]}`} />
        <div className="flex-1">
          <h3 className="text-sm font-medium mb-1">{title}</h3>
          <p className="text-sm opacity-90">{message}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="mt-3 inline-flex items-center text-sm font-medium hover:underline"
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              Try again
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Network error component
export const NetworkError = ({ onRetry }) => (
  <ErrorMessage
    title="Connection Error"
    message="Unable to connect to the server. Please check your internet connection and try again."
    onRetry={onRetry}
    variant="card"
    className="max-w-md mx-auto mt-8"
  />
);

// Not found error component
export const NotFoundError = ({ message = 'The requested content could not be found.' }) => (
  <ErrorMessage
    title="Not Found"
    message={message}
    variant="card"
    className="max-w-md mx-auto mt-8"
  />
);

// API error component
export const APIError = ({ error, onRetry }) => {
  const getErrorMessage = (error) => {
    if (error?.response?.status === 404) {
      return 'The requested resource was not found.';
    }
    if (error?.response?.status === 500) {
      return 'Server error. Please try again later.';
    }
    if (error?.response?.status === 429) {
      return 'Too many requests. Please wait a moment and try again.';
    }
    if (error?.code === 'NETWORK_ERROR') {
      return 'Network error. Please check your connection.';
    }
    return error?.message || 'An unexpected error occurred.';
  };

  return (
    <ErrorMessage
      title="Error"
      message={getErrorMessage(error)}
      onRetry={onRetry}
      variant="card"
      className="max-w-md mx-auto mt-8"
    />
  );
};

export default ErrorMessage;
