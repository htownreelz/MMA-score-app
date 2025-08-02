import React, { useState } from 'react';

const ROUND_TIME = 300;

function App() {
  const [round, setRound] = useState(1);
  const [redTimer, setRedTimer] = useState(ROUND_TIME);
  const [blueTimer, setBlueTimer] = useState(ROUND_TIME);
  const [redIntervalId, setRedIntervalId] = useState(null);
  const [blueIntervalId, setBlueIntervalId] = useState(null);
  const [scores, setScores] = useState([]);

  const [red, setRed] = useState({ damage: 0, sigStrikes: 0, subAttempts: 0, score: 10 });
  const [blue, setBlue] = useState({ damage: 0, sigStrikes: 0, subAttempts: 0, score: 10 });

  const startRedTimer = () => {
    if (redIntervalId) return;
    const id = setInterval(() => {
      setRedTimer(prev => {
        if (prev <= 1) {
          clearInterval(id);
          setRedIntervalId(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    setRedIntervalId(id);
  };

  const stopRedTimer = () => {
    if (redIntervalId) {
      clearInterval(redIntervalId);
      setRedIntervalId(null);
    }
  };

  const startBlueTimer = () => {
    if (blueIntervalId) return;
    const id = setInterval(() => {
      setBlueTimer(prev => {
        if (prev <= 1) {
          clearInterval(id);
          setBlueIntervalId(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    setBlueIntervalId(id);
  };

  const stopBlueTimer = () => {
    if (blueIntervalId) {
      clearInterval(blueIntervalId);
      setBlueIntervalId(null);
    }
  };

  const resetRound = () => {
    stopRedTimer();
    stopBlueTimer();
    setScores([...scores, {
      round,
      red,
      blue
    }]);
    setRound(round + 1);
    setRed({ damage: 0, sigStrikes: 0, subAttempts: 0, score: 10 });
    setBlue({ damage: 0, sigStrikes: 0, subAttempts: 0, score: 10 });
    setRedTimer(ROUND_TIME);
    setBlueTimer(ROUND_TIME);
  };

  return (
    <div className="App">
      <div className="card">
        <h2>Round {round}</h2>

        <h3 style={{ color: 'red' }}>Red Corner</h3>
        <div>
          <label>Damage: </label>
          <input type="number" value={red.damage} onChange={e => setRed({ ...red, damage: Number(e.target.value) })} />
        </div>
        <div>
          <label>Significant Strikes: </label>
          <input type="number" value={red.sigStrikes} onChange={e => setRed({ ...red, sigStrikes: Number(e.target.value) })} />
        </div>
        <div>
          <label>Submission Attempts: </label>
          <input type="number" value={red.subAttempts} onChange={e => setRed({ ...red, subAttempts: Number(e.target.value) })} />
        </div>
        <div>
          <label>Score: </label>
          <select value={red.score} onChange={e => setRed({ ...red, score: Number(e.target.value) })}>
            <option value={10}>10</option>
            <option value={9}>9</option>
            <option value={8}>8</option>
          </select>
        </div>
        <p>Timer: {Math.floor(redTimer / 60)}:{('0' + (redTimer % 60)).slice(-2)}</p>
        <button onClick={startRedTimer}>Start Red Timer</button>
        <button onClick={stopRedTimer}>Stop Red Timer</button>

        <h3 style={{ color: 'blue' }}>Blue Corner</h3>
        <div>
          <label>Damage: </label>
          <input type="number" value={blue.damage} onChange={e => setBlue({ ...blue, damage: Number(e.target.value) })} />
        </div>
        <div>
          <label>Significant Strikes: </label>
          <input type="number" value={blue.sigStrikes} onChange={e => setBlue({ ...blue, sigStrikes: Number(e.target.value) })} />
        </div>
        <div>
          <label>Submission Attempts: </label>
          <input type="number" value={blue.subAttempts} onChange={e => setBlue({ ...blue, subAttempts: Number(e.target.value) })} />
        </div>
        <div>
          <label>Score: </label>
          <select value={blue.score} onChange={e => setBlue({ ...blue, score: Number(e.target.value) })}>
            <option value={10}>10</option>
            <option value={9}>9</option>
            <option value={8}>8</option>
          </select>
        </div>
        <p>Timer: {Math.floor(blueTimer / 60)}:{('0' + (blueTimer % 60)).slice(-2)}</p>
        <button onClick={startBlueTimer}>Start Blue Timer</button>
        <button onClick={stopBlueTimer}>Stop Blue Timer</button>

        <div style={{ marginTop: '1rem' }}>
          <button onClick={resetRound}>End Round</button>
        </div>
      </div>

      <div className="card">
        <h3>Score Summary</h3>
        <ul>
          {scores.map((s, index) => (
            <li key={index}>
              Round {s.round} - Red: {s.red.score} (Damage: {s.red.damage}, Strikes: {s.red.sigStrikes}, Subs: {s.red.subAttempts}) | 
              Blue: {s.blue.score} (Damage: {s.blue.damage}, Strikes: {s.blue.sigStrikes}, Subs: {s.blue.subAttempts})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
