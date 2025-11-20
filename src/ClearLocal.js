// ClearLocal.js
import React from 'react';

const ClearLocal = () => {
  const handleClearData = () => {
    localStorage.clear(); // Clears all data in localStorage
    alert('Local storage cleared!');
  };

  return (
    <div>
      <button onClick={handleClearData}>Clear All Data</button>
    </div>
  );
};

export default ClearLocal;
