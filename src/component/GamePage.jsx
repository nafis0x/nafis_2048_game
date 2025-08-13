import { useEffect, useState } from 'react';

export default function Game2048() {
  const size = 4;
  const numbers = [2, 4, 8, 16, 32];
  const [grid, setGrid] = useState(Array(size).fill(null).map(() => Array(size).fill(null)));
  const [score, setScore] = useState(0);
  const [dragged, setDragged] = useState(null);

  useEffect(() => {
    init();
  }, []);

  const init = () => {
    let g = Array(size)
      .fill(null)
      .map(() => Array(size).fill(null));
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        g[r][c] = numbers[Math.floor(Math.random() * numbers.length)];
      }
    }
    setGrid(g);
    setScore(0);
  };

  const mergeTiles = (from, to) => {
    let g = grid.map(row => [...row]);
    if (g[from.r][from.c] === g[to.r][to.c]) {
      const newValue = g[to.r][to.c] * 2;
      g[to.r][to.c] = newValue;
      g[from.r][from.c] = numbers[Math.floor(Math.random() * numbers.length)];
      if (newValue === 2048) {
        setScore(prev => prev + 100);
        setTimeout(() => {
          g[to.r][to.c] = numbers[Math.floor(Math.random() * numbers.length)];
          setGrid(g);
        }, 500);
      } else {
        setGrid(g);
      }
    }
  };

  const tileStyle = {
    width: '60px',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eee',
    borderRadius: '6px',
    fontSize: '18px',
    fontWeight: 'bold',
    margin: '4px',
    cursor: 'grab'
  };

  const rowStyle = {
    display: 'flex'
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Drag‑and‑Drop 2048</div>
          <div>Goal: make <strong>2048</strong> fast</div>
        </div>
        <div>
          <div>Score: {score}</div>
          <button onClick={init}>New Game</button>
        </div>
      </header>
      <div style={{ marginTop: '20px' }}>
        {grid.map((row, r) => (
          <div key={r} style={rowStyle}>
            {row.map((cell, c) => (
              <div
                key={c}
                style={tileStyle}
                draggable
                onDragStart={() => setDragged({ r, c })}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragged && (dragged.r === r || dragged.c === c) && !(dragged.r === r && dragged.c === c)) {
                    mergeTiles(dragged, { r, c });
                  }
                }}
              >
                {cell}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
