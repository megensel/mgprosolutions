'use client';

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 text-gray-900 min-h-screen flex flex-col items-center justify-center px-4 font-sans">
        <div className="max-w-md w-full text-center">
          <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-orange-500 mx-auto mb-6" />
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Something went wrong
          </h1>
          <p className="text-gray-600 mb-6">
            We encountered an error. Please try again.
          </p>
          <button
            onClick={() => reset()}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
