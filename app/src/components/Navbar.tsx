const Navbar = () => {
  return (
    <>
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
    </>
  );
};
