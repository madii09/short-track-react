'use client';

import Link from 'next/link';

export default function NotFound() {
  return (
    <main className='min-h-screen flex flex-col items-center justify-center'>
      <h1>Page not found</h1>
      <Link href='/'>Go home</Link>
    </main>
  );
}
