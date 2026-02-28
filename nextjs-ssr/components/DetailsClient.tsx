'use client';

import type { CharacterDetails } from '../types/types';
import Image from 'next/image';

interface Props {
  character: CharacterDetails;
  onClose: () => void;
}

export default function DetailsClient({ character, onClose }: Props) {
  return (
    <div className='relative max-w-md mx-auto p-4 flex flex-col gap-4'>
      <button
        onClick={onClose}
        className='absolute top-2 right-2 text-xl cursor-pointer'
      >
        ✕
      </button>

      <h2 className='text-xl font-bold'>{character.name}</h2>

      <div className='relative w-full h-100'>
        <Image
          src={character.image}
          alt={character.name}
          fill
          sizes='(max-width: 768px)'
          className='object-cover rounded'
          loading='eager'
        />
      </div>

      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>
      <p>Gender: {character.gender}</p>
      <p>Origin: {character.origin.name}</p>
      <p>Location: {character.location.name}</p>
    </div>
  );
}
