import { Link } from 'react-router-dom';
import Button from '../components/Button';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-9xl font-bold text-gray-300 mb-4">
          404
        </div>
        <h1 className="text-4xl font-bold text-black mb-4">
          Page Not Found
        </h1>
        <p className="text-xl text-gray-700 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button size="lg">
            Go Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;