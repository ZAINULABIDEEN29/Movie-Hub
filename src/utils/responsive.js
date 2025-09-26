import { useState, useEffect } from 'react';

/**
 * Custom hook to get current screen size
 * @returns {object} Screen size information
 */
export const useScreenSize = () => {
  const [screenSize, setScreenSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
    isMobile: window.innerWidth < 640,
    isTablet: window.innerWidth >= 640 && window.innerWidth < 1024,
    isDesktop: window.innerWidth >= 1024,
    isLarge: window.innerWidth >= 1280,
    isXLarge: window.innerWidth >= 1536
  });

  useEffect(() => {
    const handleResize = () => {
      setScreenSize({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 640,
        isTablet: window.innerWidth >= 640 && window.innerWidth < 1024,
        isDesktop: window.innerWidth >= 1024,
        isLarge: window.innerWidth >= 1280,
        isXLarge: window.innerWidth >= 1536
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return screenSize;
};

/**
 * Get responsive grid columns based on screen size
 * @param {object} screenSize - Screen size object from useScreenSize
 * @returns {number} Number of columns
 */
export const getResponsiveColumns = (screenSize) => {
  if (screenSize.isMobile) return 1;
  if (screenSize.isTablet) return 2;
  if (screenSize.isDesktop) return 3;
  if (screenSize.isLarge) return 4;
  return 5;
};

/**
 * Get responsive image size based on screen size
 * @param {object} screenSize - Screen size object from useScreenSize
 * @returns {string} Image size
 */
export const getResponsiveImageSize = (screenSize) => {
  if (screenSize.isMobile) return 'SMALL';
  if (screenSize.isTablet) return 'MEDIUM';
  return 'LARGE';
};

/**
 * Get responsive container padding based on screen size
 * @param {object} screenSize - Screen size object from useScreenSize
 * @returns {string} Padding class
 */
export const getResponsivePadding = (screenSize) => {
  if (screenSize.isMobile) return 'px-4';
  if (screenSize.isTablet) return 'px-6';
  return 'px-8';
};

/**
 * Get responsive text size based on screen size
 * @param {string} baseSize - Base text size (sm, base, lg, xl, etc.)
 * @param {object} screenSize - Screen size object from useScreenSize
 * @returns {string} Responsive text size class
 */
export const getResponsiveTextSize = (baseSize, screenSize) => {
  const sizeMap = {
    xs: screenSize.isMobile ? 'text-xs' : 'text-sm',
    sm: screenSize.isMobile ? 'text-sm' : 'text-base',
    base: screenSize.isMobile ? 'text-base' : 'text-lg',
    lg: screenSize.isMobile ? 'text-lg' : 'text-xl',
    xl: screenSize.isMobile ? 'text-xl' : 'text-2xl',
    '2xl': screenSize.isMobile ? 'text-2xl' : 'text-3xl',
    '3xl': screenSize.isMobile ? 'text-3xl' : 'text-4xl',
    '4xl': screenSize.isMobile ? 'text-4xl' : 'text-5xl'
  };

  return sizeMap[baseSize] || baseSize;
};

/**
 * Get responsive spacing based on screen size
 * @param {string} baseSpacing - Base spacing (sm, md, lg, xl, etc.)
 * @param {object} screenSize - Screen size object from useScreenSize
 * @returns {string} Responsive spacing class
 */
export const getResponsiveSpacing = (baseSpacing, screenSize) => {
  const spacingMap = {
    sm: screenSize.isMobile ? 'space-y-2' : 'space-y-3',
    md: screenSize.isMobile ? 'space-y-3' : 'space-y-4',
    lg: screenSize.isMobile ? 'space-y-4' : 'space-y-6',
    xl: screenSize.isMobile ? 'space-y-6' : 'space-y-8'
  };

  return spacingMap[baseSpacing] || baseSpacing;
};
