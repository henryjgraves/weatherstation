import { Routes, Route, BrowserRouter } from 'react-router-dom';
import { APITester } from './APITester';
import './index.css';

import logo from './logo.svg';
import reactLogo from './react.svg';

// Placeholder components for the required pages
// In a real application, these would be imported from separate files.
const LoginPage = () => <h1>Login Page</h1>;
const DashboardPage = () => <h1>Dashboard</h1>;
const TemperaturePage = () => <h1>Temperature Readings</h1>;
const RainfallPage = () => <h1>Rainfall Data</h1>;
const WindPage = () => <h1>Wind Speed Data</h1>;
const HumidityPage = () => <h1>Humidity Levels</h1>;

export function App() {
  return (
    <div className="app">
      <div className="logo-container">
        <img src={logo} alt="Bun Logo" className="logo bun-logo" />
        <img src={reactLogo} alt="React Logo" className="logo react-logo" />
      </div>

      <h1 className="app-title">Bun + Reacttests</h1>
      <p>
        Edit <code className="code">src/App.tsx</code> and save to test HMR
      </p>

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
