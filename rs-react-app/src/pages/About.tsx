import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="p-8 max-w-2xl mx-auto text-white">
      <h1 className="text-3xl font-bold mb-4">About</h1>
      <p className="mb-2">
        Author: <strong>Madina Mamatmuradova</strong>
      </p>
      <p className="mb-2">
        RS School Short Track Course:{' '}
        <a
          href="https://rs.school/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-600 hover:underline"
        >
          Visit Course
        </a>
      </p>
      <Link
        to="/"
        className="inline-block mt-4 px-4 py-2 bg-cyan-600 text-white rounded hover:bg-gray-600"
      >
        Back to Home
      </Link>
    </div>
  );
}
