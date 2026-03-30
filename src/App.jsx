import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isX, setIsX] = useState(true);

  const winners = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  
  const calculateWinner = () => {
    for (let [a, b, c] of winners) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
    }
    return null;
  };

  const winner = calculateWinner();

  const handleClick = (i) => {
    if (board[i] || winner) return; 
    board[i] = isX ? "X" : "O"; // Board update
    setBoard([...board]);
    setIsX(!isX);
  };

  return (
    <div className="game">
      <h1 className="title">Tic Tac Toe</h1>

      <h2 className={winner ? "winner-text" : "next-player"}>
  {winner ? `Winner: ${winner} 🏆` : `Next: ${isX ? "X" : "O"}`}
</h2>

      <div className="board">
        {board.map((val, i) => (
          <button key={i} className={`btn ${val}`} onClick={() => handleClick(i)}>
            {val}
          </button>
        ))}
      </div>

      <button className="reset" onClick={() => setBoard(Array(9).fill(null))}>Restart</button>
    </div>
  );
}