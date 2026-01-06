import React from 'react';

function Interests({ interests, theme }) {
  const listStyle = {
    paddingLeft: '20px',
    color: theme === 'dark' ? '#6579c2ff' : '#2a4291ff'
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <h2>Interests</h2>
      {interests.length > 0 ? (
        <ul style={listStyle}>
          {interests.map((interest, index) => (
            <li key={index}>
              {interest}
            </li>
          ))}
        </ul>
      ) : (
        <p style={{ color: theme === 'dark' ? '#b5c4fbff' : '#ceb3f4ff' }}>
          No interests yet...
        </p>
      )}
    </div>
  );
}

export default Interests;