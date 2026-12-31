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
        {/* Right Segment: Navigation Links */}
        <div className="flex space-x-2">
          <Button secondary onClick={() => handleNavigation('/dashboard')}>
            Dashboard
          </Button>
          <div className="flex space-x-2">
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
        </div>
      </nav>
    </>
  );
};

export default Navbar;
