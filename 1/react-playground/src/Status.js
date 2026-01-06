import React from 'react';

function Status({ isOnline, name }) {
  return (
    <span>
      {isOnline ? `🟢 ${name} is online` : `🔴 ${name} is offline`}
    </span>
  );
}

export default Status;