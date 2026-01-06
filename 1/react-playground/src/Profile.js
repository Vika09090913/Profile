import React from 'react';

function Profile({ theme, name, onNameChange }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <h2>👤 Profile</h2>
      <p>Welcome, <strong>{name}!</strong></p>
      <label>
        Change your name:
        <input
          type="text"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          style={{
            marginLeft: '10px',
            padding: '5px',
            backgroundColor: theme === 'dark' ? '#333' : '#fff',
            color: theme === 'dark' ? '#fff' : '#000',
            border: '1px solid #91ffdcff'
          }}
        />
      </label>
    </div>
  );
}

export default Profile;