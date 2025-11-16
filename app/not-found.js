import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center bg-white text-center p-4">
      <div>
        <h1 className="text-6xl md:text-9xl font-extrabold text-purple-600">404</h1>
        <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mt-4">
          Page Not Found
        </h2>
        <p className="text-lg text-gray-600 mt-2">
          Sorry, we couldn't find the page you're looking for.
        </p>
        <Link 
          href="/" 
          className="inline-block mt-8 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition duration-300"
        >
          Go Back to Home
        </Link>
      </div>
    </div>
  );
}
