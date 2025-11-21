import React, { useState, useEffect } from 'react';
import { Movie } from './types';
import { getMovies } from './services/movieService';
import { MovieCard } from './components/MovieCard';
import { SafeAdFrame } from './components/SafeAdFrame';
import { AD_CODES } from './constants';

const BATCH_SIZE = 12;
const TOTAL_MOVIES = 1200; // More than 1000 as requested

export default function App() {
  const [allMovies, setAllMovies] = useState<Movie[]>([]);
  const [displayedMovies, setDisplayedMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Generate the massive list of movies once on mount
    const movies = getMovies(TOTAL_MOVIES);
    setAllMovies(movies);
    setDisplayedMovies(movies.slice(0, BATCH_SIZE));
    setLoading(false);
  }, []);

  const loadMore = () => {
    const nextPage = page + 1;
    const startIndex = 0;
    const endIndex = nextPage * BATCH_SIZE;
    
    setDisplayedMovies(allMovies.slice(startIndex, endIndex));
    setPage(nextPage);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      
      {/* Navbar */}
      <header className="bg-gray-900 border-b border-gray-700 sticky top-0 z-50 shadow-2xl">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
             </svg>
             <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-orange-500">
               Movies and More
             </h1>
          </div>
          <div className="hidden md:block">
            <a href={AD_CODES.DIRECT_LINK_URL} target="_blank" rel="noreferrer" className="text-sm bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded border border-gray-600">
              Premium Access
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow container mx-auto px-4 py-8">
        
        {/* Global Ad Spot (One specific place as requested) */}
        <div className="mb-12 w-full bg-gray-800 p-4 rounded-lg border border-gray-700 text-center">
            <h3 className="text-gray-500 text-xs uppercase tracking-wider mb-2">Sponsored Content</h3>
            <SafeAdFrame 
                htmlContent={AD_CODES.BANNER_INVOKE} 
                height={100} 
                title="Header Billboard Ad"
            />
        </div>

        <div className="mb-6">
           <h2 className="text-xl font-semibold text-white mb-2">Latest Releases</h2>
           <p className="text-gray-400 text-sm">Browsing {displayedMovies.length} of {allMovies.length} titles</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-red-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
            {displayedMovies.map((movie, index) => (
              <MovieCard key={movie.id} movie={movie} index={index} />
            ))}
          </div>
        )}

        {/* Load More Button */}
        {displayedMovies.length < allMovies.length && (
          <div className="mt-12 text-center">
            <button
              onClick={loadMore}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-12 rounded-full shadow-lg transform transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
            >
              Load More Movies
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-950 border-t border-gray-800 mt-12 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-6">
             {/* Footer Ad (One of the extra scripts) */}
             <SafeAdFrame 
                htmlContent={AD_CODES.SCRIPT_2} 
                height={60} 
                title="Footer Ad"
             />
          </div>
          <p className="text-gray-500 text-sm">
            © 2023 Movies and More. All rights reserved. 
            <br />
            <span className="text-xs text-gray-600">Data is mock generated for demonstration purposes.</span>
          </p>
        </div>
      </footer>
    </div>
  );
}