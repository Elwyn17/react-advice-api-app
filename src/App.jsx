import { useState } from 'react';
import './App.css'

function App() {

  const [advice, setAdvice] = useState('Click the Button to get Advice');
  const [count, setCount] = useState(0);

  async function getAdvice() {
    const res = await fetch('https://api.adviceslip.com/advice');
    const data = await res.json();
    setAdvice(data.slip.advice);
    setCount((count) => count + 1);
  }

  return (
    <div>
      <h1>{advice}</h1>
      <button onClick={getAdvice}>Get advice</button>
      <Message count={count} />
    </div>
  );
}

function Message({count}) {
  return (
    <div>
      <p>You have read <strong>{count}</strong> pieces of advice.</p>
    </div>
  );
}

export default App
