import React from 'react';

export default function SimpleTest() {
  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'red',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '40px',
      color: 'white',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div>
        <h1>React is Working!</h1>
        <p>If you see this red screen with white text, React is loaded correctly.</p>
      </div>
    </div>
  );
}
