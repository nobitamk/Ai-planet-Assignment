// Header.jsx
import React from 'react';
import logo from '../images/aiplanet.jpeg'; // adjust path if needed

const Header = () => {
  return (
    <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {/* Replaced green circle with logo image */}
        <img 
          src={logo} 
          alt="GenAI Logo" 
          style={{ width: '40px', height: '40px', borderRadius: '50%', marginRight: '10px', objectFit: 'cover' }} 
        />
        <h2>GenAI Stack</h2>
      </div>
      <div style={{ backgroundColor: 'purple', color: 'white', borderRadius: '50%', padding: '5px 10px' }}>S</div>
    </header>
  );
};

export default Header;
