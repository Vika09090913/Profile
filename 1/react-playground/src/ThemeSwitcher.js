import React from 'react';

function ThemeSwitcher({ currentTheme, onThemeChange }) {
  const nextTheme = () => {
    if (currentTheme === 'light') return 'dark';
    if (currentTheme === 'dark') return 'light';
    return 'light'; 
  };

  const handleThemeChange = () => {
    onThemeChange(nextTheme());
  };

  return (
    <div>
      <h2>Theme Switcher</h2>
      <p>Current theme: <strong>{currentTheme}</strong></p>
      <button onClick={handleThemeChange}>Change Theme</button>
    </div>
  );
}

export default ThemeSwitcher;