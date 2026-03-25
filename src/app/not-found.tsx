export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-navy text-white">
      <div className="text-center">
        <h1 className="text-6xl font-heading font-bold mb-4">404</h1>
        <p className="text-xl text-gray-400 mb-8">Page not found</p>
        <a
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 bg-gold text-white font-semibold rounded-md hover:bg-gold-light transition-colors"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}
