/**
 * Format a number with commas (e.g., 1000000 -> 1,000,000)
 * @param {number} num - The number to format
 * @returns {string} Formatted number string
 */
export const formatNumber = (num) => {
  if (typeof num !== 'number') return '0';
  return num.toLocaleString();
};

/**
 * Format currency (e.g., 1000000 -> $1,000,000)
 * @param {number} amount - The amount to format
 * @param {string} currency - The currency code (default: USD)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'USD') => {
  if (typeof amount !== 'number') return 'N/A';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

/**
 * Format runtime in minutes to hours and minutes (e.g., 125 -> 2h 5m)
 * @param {number} minutes - Runtime in minutes
 * @returns {string} Formatted runtime string
 */
export const formatRuntime = (minutes) => {
  if (typeof minutes !== 'number') return 'N/A';
  
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  if (hours === 0) {
    return `${remainingMinutes}m`;
  }
  
  return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
};

/**
 * Format date to readable format (e.g., "2023-12-25" -> "December 25, 2023")
 * @param {string} dateString - Date string
 * @param {object} options - Intl.DateTimeFormat options
 * @returns {string} Formatted date string
 */
export const formatDate = (dateString, options = {}) => {
  if (!dateString) return 'N/A';
  
  const defaultOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options
  };
  
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', defaultOptions);
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Invalid Date';
  }
};

/**
 * Format date to short format (e.g., "2023-12-25" -> "Dec 25, 2023")
 * @param {string} dateString - Date string
 * @returns {string} Formatted date string
 */
export const formatDateShort = (dateString) => {
  return formatDate(dateString, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

/**
 * Format vote average to percentage (e.g., 7.5 -> "75%")
 * @param {number} voteAverage - Vote average (0-10 scale)
 * @returns {string} Formatted percentage string
 */
export const formatVoteAverage = (voteAverage) => {
  if (typeof voteAverage !== 'number') return 'N/A';
  return `${Math.round(voteAverage * 10)}%`;
};

/**
 * Get rating color based on vote average
 * @param {number} voteAverage - Vote average (0-10 scale)
 * @returns {string} Tailwind CSS color class
 */
export const getRatingColor = (voteAverage) => {
  if (typeof voteAverage !== 'number') return 'text-gray-500';
  
  if (voteAverage >= 8) return 'text-green-500';
  if (voteAverage >= 7) return 'text-yellow-500';
  if (voteAverage >= 6) return 'text-orange-500';
  return 'text-red-500';
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text || typeof text !== 'string') return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

/**
 * Format genres array to string
 * @param {Array} genres - Array of genre objects
 * @param {number} maxGenres - Maximum number of genres to show
 * @returns {string} Formatted genres string
 */
export const formatGenres = (genres, maxGenres = 3) => {
  if (!Array.isArray(genres) || genres.length === 0) return 'N/A';
  
  const genreNames = genres.slice(0, maxGenres).map(genre => 
    typeof genre === 'object' ? genre.name : genre
  );
  
  return genreNames.join(', ');
};

/**
 * Calculate age from birth date
 * @param {string} birthDate - Birth date string
 * @returns {number} Age in years
 */
export const calculateAge = (birthDate) => {
  if (!birthDate) return null;
  
  try {
    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age;
  } catch (error) {
    console.error('Error calculating age:', error);
    return null;
  }
};
