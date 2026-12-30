import { Routes, Route, BrowserRouter } from 'react-router-dom';
import { APITester } from './APITester';
import DashboardPage from './pages/Dashboard';
import LoginPage from './pages/LoginPage';
import HumidityPage from './pages/HumidityPage';
import RainfallPage from './pages/RainfallPage';
import TemperaturePage from './pages/TemperaturePage';
import WindPage from './pages/WindPage';
import './index.css';

import logo from './logo.svg';
import reactLogo from './react.svg';

export function App() {
  return (
    <div className="app">
      {/* Router setup */}
      <BrowserRouter>
        <div className="content-area">
          <nav style={{ marginBottom: '20px' }}>
            <a href="/dashboard" style={{ marginRight: '15px' }}>
              Dashboard
            </a>
            <a href="/login" style={{ marginRight: '15px' }}>
              Login
            </a>
            <a href="/temperature" style={{ marginRight: '15px' }}>
              Temperature
            </a>
            <a href="/rainfall" style={{ marginRight: '15px' }}>
              Rainfall
            </a>
            <a href="/wind" style={{ marginRight: '15px' }}>
              Wind
            </a>
            <a href="/humidity">Humidity</a>
          </nav>

          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/temperature" element={<TemperaturePage />} />
            <Route path="/rainfall" element={<RainfallPage />} />
            <Route path="/wind" element={<WindPage />} />
            <Route path="/humidity" element={<HumidityPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
