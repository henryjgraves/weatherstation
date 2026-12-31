import { useNavigate, useLocation } from 'react-router-dom';
import Button from './Button';

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <>
      <nav className="flex justify-between items-center mb-6 p-4 border-b border-gray-200 bg-white shadow-sm">
        {/* Left Segment: Login Status Placeholder */}
        <div className="min-w-[150px] text-sm text-gray-600">
          Login Status:{' '}
          <span className="font-semibold text-red-600">Logged Out</span>
        </div>

        {/* Middle Segment: App Banner (Centered) */}
        <div className="flex-grow text-center">
          <h1 className="text-2xl font-extrabold text-gray-800 tracking-wider">
            Weather Station
          </h1>
        </div>

        {/* Right Segment: Navigation Links */}
        <div className="flex space-x-2">
          <Button onClick={() => handleNavigation('/dashboard')}>
            Dashboard
          </Button>
          <Button onClick={() => handleNavigation('/login')}>Login</Button>
          <Button onClick={() => handleNavigation('/temperature')}>
            Temperature
          </Button>
          <Button onClick={() => handleNavigation('/rainfall')}>
            Rainfall
          </Button>
          <Button onClick={() => handleNavigation('/wind')}>Wind</Button>
          <Button onClick={() => handleNavigation('/humidity')}>
            Humidity
          </Button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
