// apps/frontend/src/App.jsx
import { useEffect, useState } from 'react';

function App() {
  const [data, setData] = useState(null);
  const [counter, setCounter] = useState(null);

  useEffect(() => {
    fetch('http://localhost/api')
      .then(r => r.json())
      .then(setData);

    fetch('http://localhost/api/redis')
      .then(r => r.json())
      .then(d => setCounter(d.redis_counter));
  }, []);

  return (
    <div style={{padding: 40, fontFamily: 'sans-serif'}}>
      <h1>Production-ready Docker Demo</h1>
      <h2>Backend говорит: {data?.message || 'загрузка...'}</h2>
      <h3>Redis counter: {counter || '—'}</h3>
      <button onClick={() => window.location.reload()}>Обновить counter</button>
    </div>
  );
}

export default App;