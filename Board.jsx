import React from "react";

export default function Square({ value, onClick }) {
  const cls = value === "X" ? "x-mark" : value === "O" ? "o-mark" : "";
  return (
    <button
      className={`square ${cls}`}
      onClick={onClick}
      aria-label={`casilla ${value || "vacía"}`}
    >
      {value}
    </button>
  );
}
