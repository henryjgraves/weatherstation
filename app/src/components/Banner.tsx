import { useNavigate, useLocation } from 'react-router-dom';
import Button from './Button';

const Banner = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <div className="">
      <nav className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 p-6 bg-white rounded-lg mb-5 border-gray-100">
        {/* Left Segment */}
        <div className="text-sm text-gray-600 flex items-center space-x-2 min-w-0 justify-self-start">
          <span className="font-medium">Login Status:</span>
          <span className="text-red-600 font-semibold">Logged Out</span>
        </div>

        {/* Middle Segment */}
        <div className="justify-self-center">
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight whitespace-nowrap">
            Weather Station
          </h1>
        </div>

        {/* Right Segment */}
        <div className="flex space-x-3 justify-self-end">
          <Button primary onClick={() => handleNavigation('/login')}>
            Login
          </Button>
        </div>
      </nav>
    </div>
  );
};

export default Banner;
