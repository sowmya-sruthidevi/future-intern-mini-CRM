import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center bg-primary-50">
      <div className="text-center">
        <div className="text-6xl font-bold text-primary-600">404</div>
        <p className="mt-2 text-slate-400">Page not found</p>
        <Link to="/" className="btn-primary mt-4 inline-flex">Go home</Link>
      </div>
    </div>
  );
}
