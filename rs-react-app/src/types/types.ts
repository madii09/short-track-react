export interface ApiInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface ApiResponse {
  info: ApiInfo;
  results: {
    id: number;
    name: string;
    gender: string;
    species: string;
    image: string;
  }[];
}

export interface CharacterItem {
  id: number;
  name: string;
  gender: string;
  species: string;
  image: string;
}

export interface CharacterDetails extends CharacterItem {
  status: string;
  origin: { name: string };
  location: { name: string };
}
