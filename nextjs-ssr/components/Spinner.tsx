'use client';

export default function Spinner() {
  return (
    <div className='flex justify-center items-center py-10'>
      <div className='w-12 h-12 border-4 border-t-4 border-gray-300 border-t-cyan-600 rounded-full animate-spin'></div>
    </div>
  );
}
