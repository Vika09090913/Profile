import React, { useState } from 'react';
import Profile from './Profile';
import Counter from './Counter';
import ThemeSwitcher from './ThemeSwitcher';
import Status from './Status';
import Interests from './Interests';

function App() {
  const [theme, setTheme] = useState('light');
  const [isOnline, setIsOnline] = useState(true);
  const [userName, setUserName] = useState('User'); 

  const toggleOnline = () => {
    setIsOnline(!isOnline);
  };

  const interestsList = ['React', 'Coding', 'Studying', 'Drawing', 'Watching Films'];

  const pageStyle = {
    padding: '20px',
    backgroundColor:
      theme === 'dark' ? '#371a61ff' :
      theme === 'light' ? '#8fc5ffff' : '#9db9ffff',
    color: theme === 'dark' ? '#ffffffff' : '#240b4cff',
    fontFamily: 'Arial, sans-serif',
  };

  return (
    <div style={pageStyle}>
      <h1>Profile</h1>

      { }
      <Profile 
        theme={theme} 
        name={userName} 
        onNameChange={setUserName} 
      />

      <Counter />

      <ThemeSwitcher currentTheme={theme} onThemeChange={setTheme} />

      <div style={{ marginTop: '20px' }}>
        { }
        <Status isOnline={isOnline} name={userName} />
        <button
          onClick={toggleOnline}
          style={{
            marginLeft: '10px',
            padding: '5px 10px',
            backgroundColor: isOnline ? '#f8d7da' : '#d1e7dd',
            border: '1px solid #ccc',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {isOnline ? 'Go offline' : 'Go online'}
        </button>
      </div>

      <Interests interests={interestsList} theme={theme} />
    </div>
  );
}

export default App;