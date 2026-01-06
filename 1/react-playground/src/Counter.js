import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const plus = () => setCount(count + 1);
  const minus = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={{ marginBottom: '20px' }}>
      <h2>Counter</h2>
      <p>Count: <strong>{count}</strong></p>
      <button onClick={plus}>+1</button>
      <button onClick={minus}>-1</button>
      <button onClick={reset} style={{ backgroundColor: '#3ab3f9ff' }}>Reset</button>
    </div>
  );
}

export default Counter;