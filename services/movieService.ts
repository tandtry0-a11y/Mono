import { Movie } from '../types';

const GENRES = ['Action', 'Sci-Fi', 'Drama', 'Comedy', 'Horror', 'Thriller', 'Romance', 'Documentary'];
const ADJECTIVES = ['The Dark', 'Eternal', 'Lost', 'Rising', 'Falling', 'Infinite', 'Last', 'First', 'Brave', 'Silent'];
const NOUNS = ['Knight', 'Star', 'Journey', 'World', 'Legend', 'Dream', 'Warrior', 'Hope', 'Destiny', 'Shadow'];

const generateRandomDate = (start: Date, end: Date) => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString().split('T')[0];
};

// Efficiently generate 1000 movies without hardcoding
export const getMovies = (count: number = 1000): Movie[] => {
  const movies: Movie[] = [];
  
  for (let i = 1; i <= count; i++) {
    const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
    const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
    const genre = GENRES[Math.floor(Math.random() * GENRES.length)];
    
    movies.push({
      id: i,
      title: `${adj} ${noun} ${i > 20 ? i : ''}`, // Add number to ensure uniqueness for large list
      releaseDate: generateRandomDate(new Date(2000, 0, 1), new Date(2025, 11, 31)),
      rating: parseFloat((Math.random() * (5.0 - 3.0) + 3.0).toFixed(1)), // 3.0 to 5.0
      description: `A ${genre.toLowerCase()} masterpiece following the journey of a ${noun.toLowerCase()} in a world of ${adj.toLowerCase()} chaos. Released exclusively on our platform.`,
      imageUrl: `https://picsum.photos/300/450?random=${i}`,
      genre: genre,
      duration: `${Math.floor(Math.random() * 60 + 80)} min`
    });
  }
  
  return movies;
};