import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);

  const cells = [];
  for (let row = 1; row <= 10; row++) {
    for (let col = 1; col <= 10; col++) {
      cells.push({ row, col, value: row * col });
    }
  }

  return (
    <div className="layout">
      <div className="controls">
        <div className="panel">
          <div className="slider-row">
            <span className="label">Yatay (X)</span>
            <span className="val val-x">{x}</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            value={x}
            onChange={(e) => setX(parseInt(e.target.value))}
            step="1"
            style={{ width: "100%" }}
          />
        </div>

        <div className="panel">
          <div className="slider-row">
            <span className="label">Dikey (Y)</span>
            <span className="val val-y">{y}</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            value={y}
            onChange={(e) => setY(parseInt(e.target.value))}
            step="1"
            style={{ width: "100%" }}
          />
        </div>

        <div className="panel result-panel">
          <div className="label">Sonuç</div>
          <div className="result-num">{x * y}</div>
          <div className="formula">
            {x} × {y}
          </div>
        </div>
      </div>

      <div className="grid-container">
        <div className="grid">
          {cells.map((cell) => {
            const active = cell.col <= x && cell.row <= y;
            return (
              <div
                key={`${cell.row}-${cell.col}`}
                className={`cell ${active ? "active" : ""}`}
              >
                {active ? cell.value : ""}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
