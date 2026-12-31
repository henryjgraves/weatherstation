import { useNavigate, useLocation } from 'react-router-dom';
import Button from './Button';

const Banner = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <>
      <nav>
        {/* Left Segment: Login Status Placeholder */}
        <div>
          Login Status: <span>Logged Out</span>
        </div>

        {/* Middle Segment: App Banner (Centered) */}
        <div>Weather Station</div>

        {/* Right Segment: Navigation Links */}
        <div>
          <Button primary onClick={() => handleNavigation('/login')}>
            Login
          </Button>
        </div>
      </nav>
    </>
  );
};

export default Banner;
