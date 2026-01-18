export interface ApiResponse {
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
