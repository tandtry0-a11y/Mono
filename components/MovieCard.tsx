import React from 'react';
import { Movie } from '../types';
import { SafeAdFrame } from './SafeAdFrame';
import { AD_CODES } from '../constants';

interface MovieCardProps {
  movie: Movie;
  index: number;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, index }) => {
  
  // Rotate ads based on index to ensure variety
  const topAd = index % 2 === 0 ? AD_CODES.BANNER_468 : AD_CODES.BANNER_INVOKE;
  const bottomAd = index % 2 === 0 ? AD_CODES.SCRIPT_1 : AD_CODES.NATIVE_RESPONSIVE;
  
  // Determine ad height based on type
  const topHeight = index % 2 === 0 ? 70 : 100;
  const bottomHeight = index % 2 === 0 ? 60 : 260;

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-700 flex flex-col">
      
      {/* --- Top Ad Spot --- */}
      <div className="bg-black/30 p-2 border-b border-gray-700">
        <div className="text-xs text-gray-500 text-center mb-1">SPONSORED</div>
        <SafeAdFrame 
          htmlContent={topAd} 
          height={topHeight} 
          title={`Top Ad ${movie.id}`}
        />
      </div>

      {/* --- Movie Content --- */}
      <div className="relative group">
        <img 
          src={movie.imageUrl} 
          alt={movie.title} 
          className="w-full h-96 object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 bg-yellow-500 text-black font-bold px-2 py-1 rounded text-sm">
          IMDB {movie.rating}
        </div>
      </div>

      <div className="p-5 flex-grow">
        <h2 className="text-2xl font-bold text-white mb-2 truncate">{movie.title}</h2>
        <div className="flex justify-between text-sm text-gray-400 mb-3">
          <span>{movie.releaseDate}</span>
          <span>{movie.genre}</span>
          <span>{movie.duration}</span>
        </div>
        <p className="text-gray-300 text-sm line-clamp-3">{movie.description}</p>
        
        <a 
           href={AD_CODES.DIRECT_LINK_URL} 
           target="_blank" 
           rel="noopener noreferrer"
           className="mt-4 block w-full text-center bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors"
        >
           Watch Now
        </a>
      </div>

      {/* --- Bottom Ad Spot --- */}
      <div className="bg-black/30 p-2 border-t border-gray-700">
        <div className="text-xs text-gray-500 text-center mb-1">ADVERTISEMENT</div>
        <SafeAdFrame 
          htmlContent={bottomAd} 
          height={bottomHeight} 
          title={`Bottom Ad ${movie.id}`}
        />
      </div>
    </div>
  );
};