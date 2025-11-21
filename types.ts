export interface Movie {
  id: number;
  title: string;
  releaseDate: string;
  rating: number;
  description: string;
  imageUrl: string;
  genre: string;
  duration: string;
}

export enum AdType {
  BANNER_468x60 = 'BANNER_468x60',
  NATIVE_300x250 = 'NATIVE_300x250',
  SCRIPT_GENERIC = 'SCRIPT_GENERIC',
  DIRECT_LINK = 'DIRECT_LINK'
}