import React from "react";
import Square from "./Square";

export default function Board({ squares, onPlay }) {
  return (
    <div className="board" role="grid">
      {squares.map((val, i) => (
        <Square key={i} value={val} onClick={() => onPlay(i)} />
      ))}
    </div>
  );
}
