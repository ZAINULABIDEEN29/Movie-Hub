# 🎬 MovieHub - Modern Movie Discovery App

A beautiful, responsive movie discovery application built with React, featuring modern design, advanced data fetching, and seamless user experience.

## ✨ Features

### 🎯 Core Functionality
- **Movie Discovery**: Browse thousands of movies with advanced filtering
- **Search**: Real-time search with debounced input
- **Movie Details**: Comprehensive movie information with cast, crew, and recommendations
- **Responsive Design**: Optimized for all screen sizes
- **Performance**: Lazy loading, caching, and optimized rendering

### 🛠️ Technical Features
- **React Router v6**: Dynamic routing with nested routes
- **React Query**: Advanced data fetching with caching and synchronization
- **Axios**: HTTP client with interceptors and error handling
- **Tailwind CSS**: Modern, utility-first styling
- **Error Boundaries**: Comprehensive error handling
- **Lazy Loading**: Code splitting with React Suspense
- **Custom Hooks**: Reusable logic for data fetching and state management

### 🎨 Design Features
- **Modern UI**: Award-winning design with glassmorphism effects
- **Smooth Animations**: CSS transitions and micro-interactions
- **Dark Theme**: Beautiful dark mode with gradient backgrounds
- **Typography**: Custom font combinations (Inter + Poppins)
- **Icons**: Lucide React icons for consistency

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Movie
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 🏗️ Architecture

### Folder Structure
```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components (Button, Input, etc.)
│   ├── layout/         # Layout components (Header, Footer, Layout)
│   └── movie/          # Movie-specific components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── services/           # API services and utilities
├── utils/              # Utility functions
├── constants/          # App constants and configuration
├── contexts/           # React contexts
└── error-boundaries/   # Error boundary components
```

### Key Components

#### 🎬 Movie Components
- **MovieCard**: Responsive movie card with hover effects
- **MovieGrid**: Flexible grid layout with loading states
- **SearchBar**: Advanced search with filters
- **FeaturedMovieCard**: Hero section movie display

#### 🎨 UI Components
- **Button**: Customizable button with variants
- **Input**: Form input with validation
- **LoadingSpinner**: Various loading states
- **ErrorMessage**: Error display components

#### 📱 Layout Components
- **Header**: Navigation with responsive menu
- **Footer**: Site footer with links
- **Layout**: Main app layout wrapper

### 🎣 Custom Hooks

#### Data Fetching Hooks
- **useMovies**: Movie discovery and category hooks
- **useMovieDetails**: Comprehensive movie data hooks
- **useDebounce**: Input debouncing for search
- **useLocalStorage**: Local storage management

#### Utility Hooks
- **useScreenSize**: Responsive design utilities

### 🔧 Services

#### API Layer
- **api.js**: Axios configuration with interceptors
- **movieService.js**: TMDB API integration

#### Utilities
- **formatters.js**: Data formatting functions
- **responsive.js**: Responsive design utilities

## 🎨 Design System

### Color Palette
- **Primary**: Red (#ef4444) - Action buttons, highlights
- **Secondary**: Slate (#64748b) - Text, borders
- **Background**: Dark gradient (slate-900 to primary-900)

### Typography
- **Primary Font**: Inter - Clean, modern sans-serif
- **Display Font**: Poppins - Bold headings and titles

### Spacing & Layout
- **Container**: Max-width 1200px with responsive padding
- **Grid**: CSS Grid with responsive breakpoints
- **Spacing**: Consistent 8px base unit

### Animations
- **Transitions**: 200-300ms cubic-bezier easing
- **Hover Effects**: Subtle scale and shadow changes
- **Loading States**: Skeleton screens and spinners

## 🔌 API Integration

### TMDB API
The app integrates with The Movie Database (TMDB) API for:
- Movie discovery and search
- Movie details and metadata
- Cast and crew information
- Images and videos
- Genres and categories

### API Features
- **Caching**: React Query handles intelligent caching
- **Error Handling**: Comprehensive error boundaries
- **Loading States**: Skeleton screens during data fetching
- **Retry Logic**: Automatic retry for failed requests
- **Rate Limiting**: Built-in request throttling

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: 1024px - 1280px
- **Large**: 1280px - 1536px
- **XL**: > 1536px

### Mobile Features
- Touch-friendly interactions
- Optimized image loading
- Responsive navigation
- Swipe gestures for carousels

## ⚡ Performance

### Optimization Techniques
- **Code Splitting**: Lazy loading with React.lazy()
- **Image Optimization**: Responsive images with lazy loading
- **Bundle Optimization**: Tree shaking and minification
- **Caching**: Intelligent data caching with React Query
- **Memoization**: React.memo for expensive components

### Loading Performance
- **Skeleton Screens**: Immediate visual feedback
- **Progressive Loading**: Staggered content loading
- **Error Recovery**: Graceful error handling

## 🛡️ Error Handling

### Error Boundaries
- **Global Error Boundary**: Catches all React errors
- **Route Error Boundary**: Per-route error handling
- **Component Error Boundary**: Granular error catching

### Error Types
- **Network Errors**: API connectivity issues
- **404 Errors**: Missing resources
- **Validation Errors**: Form input validation
- **Runtime Errors**: JavaScript execution errors

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Quality
- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting (if configured)
- **TypeScript**: Type safety (optional)

## 🚀 Deployment

### Build Process
1. **Production Build**: `npm run build`
2. **Static Files**: Generated in `dist/` folder
3. **Deployment**: Upload to any static hosting service

### Recommended Hosting
- **Vercel**: Optimized for React apps
- **Netlify**: Easy deployment with CI/CD
- **AWS S3**: Scalable static hosting
- **GitHub Pages**: Free hosting for public repos

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **TMDB**: For providing the comprehensive movie database
- **React Team**: For the amazing React framework
- **Tailwind CSS**: For the utility-first CSS framework
- **Lucide**: For the beautiful icon library

## 📞 Support

For support or questions:
- Create an issue in the repository
- Check the documentation
- Review the code comments

---

**Built with ❤️ using React, Tailwind CSS, and modern web technologies**