import { Routes, Route, BrowserRouter } from 'react-router-dom';
import { APITester } from './APITester';
import DashboardPage from './pages/Dashboard';
import LoginPage from './pages/LoginPage';
import HumidityPage from './pages/HumidityPage';
import RainfallPage from './pages/RainfallPage';
import TemperaturePage from './pages/TemperaturePage';
import WindPage from './pages/WindPage';
import Banner from './components/Banner';
import './index.css';

import logo from './logo.svg';
import reactLogo from './react.svg';

export function App() {
  return (
    <div className="app">
      {/* Router setup */}
      <BrowserRouter>
        <div className="content-area">
          <Banner />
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
