import React, { useState, useEffect } from "react";

const WHITE = "white";
const BLACK = "black";

// Unicode dictionary for chess pieces
const unicodePieces = {
  white: {
    Pawn: "♙",
    Rook: "♖",
    Knight: "♘",
    Bishop: "♗",
    King: "♔",
    Queen: "♕",
  },
  black: {
    Pawn: "♟",
    Rook: "♜",
    Knight: "♞",
    Bishop: "♝",
    King: "♚",
    Queen: "♛",
  },
};

const ChessGame = () => {
  const [gameboard, setGameboard] = useState({});
  const [playerTurn, setPlayerTurn] = useState(BLACK);
  const [message, setMessage] = useState("Welcome to the Chess Game!");

  // Initialize the board
  useEffect(() => {
    setGameboard(initializeBoard());
  }, []);

  // Place pieces on the board
  const initializeBoard = () => {
    const board = {};
    // Place pawns
    for (let i = 0; i < 8; i++) {
      board[`${i},1`] = { type: "Pawn", color: WHITE, direction: 1 };
      board[`${i},6`] = { type: "Pawn", color: BLACK, direction: -1 };
    }
    // Place major pieces
    const placements = [
      "Rook",
      "Knight",
      "Bishop",
      "Queen",
      "King",
      "Bishop",
      "Knight",
      "Rook",
    ];
    for (let i = 0; i < 8; i++) {
      board[`${i},0`] = { type: placements[i], color: WHITE };
      board[`${i},7`] = { type: placements[7 - i], color: BLACK };
    }
    return board;
  };

  // Validate moves based on piece type and rules
  const isValidMove = (startPos, endPos, piece) => {
    const [startX, startY] = startPos.split(",").map(Number);
    const [endX, endY] = endPos.split(",").map(Number);
    const dx = endX - startX;
    const dy = endY - startY;

    switch (piece.type) {
      case "Pawn":
        return validatePawnMove(dx, dy, startPos, endPos, piece);
      case "Rook":
        return validateRookMove(dx, dy, startPos, endPos, piece);
      case "Knight":
        return validateKnightMove(dx, dy);
      case "Bishop":
        return validateBishopMove(dx, dy, startPos, endPos, piece);
      case "Queen":
        return (
          validateRookMove(dx, dy, startPos, endPos, piece) ||
          validateBishopMove(dx, dy, startPos, endPos, piece)
        );
      case "King":
        return Math.abs(dx) <= 1 && Math.abs(dy) <= 1;
      default:
        return false;
    }
  };

  // Pawn movement rules
  const validatePawnMove = (dx, dy, startPos, endPos, piece) => {
    const [startX, startY] = startPos.split(",").map(Number);
    const target = gameboard[endPos];
    if (dx === 0 && dy === piece.direction && !target) {
      return true; // Normal move
    }
    if (
      Math.abs(dx) === 1 &&
      dy === piece.direction &&
      target &&
      target.color !== piece.color
    ) {
      return true; // Capture move
    }
    return false;
  };

  // Rook movement rules
  const validateRookMove = (dx, dy, startPos, endPos, piece) => {
    if (dx !== 0 && dy !== 0) return false; // Rook moves in straight lines
    return pathIsClear(startPos, endPos);
  };

  // Bishop movement rules
  const validateBishopMove = (dx, dy, startPos, endPos, piece) => {
    if (Math.abs(dx) !== Math.abs(dy)) return false; // Bishop moves diagonally
    return pathIsClear(startPos, endPos);
  };

  // Knight movement rules
  const validateKnightMove = (dx, dy) => {
    return (
      (Math.abs(dx) === 2 && Math.abs(dy) === 1) ||
      (Math.abs(dx) === 1 && Math.abs(dy) === 2)
    );
  };

  // Check if the path is clear (for Rook, Bishop, Queen)
  const pathIsClear = (startPos, endPos) => {
    const [startX, startY] = startPos.split(",").map(Number);
    const [endX, endY] = endPos.split(",").map(Number);
    const dx = Math.sign(endX - startX);
    const dy = Math.sign(endY - startY);

    let x = startX + dx;
    let y = startY + dy;

    while (`${x},${y}` !== endPos) {
      if (gameboard[`${x},${y}`]) return false;
      x += dx;
      y += dy;
    }
    return true;
  };

  // Handle moves
  const handleMove = (startPos, endPos) => {
    const piece = gameboard[startPos];
    if (!piece) {
      setMessage("No piece found at the selected position.");
      return;
    }
    if (piece.color !== playerTurn) {
      setMessage(`It's ${playerTurn}'s turn.`);
      return;
    }
    if (isValidMove(startPos, endPos, piece)) {
      const newBoard = { ...gameboard };
      newBoard[endPos] = piece;
      delete newBoard[startPos];
      setGameboard(newBoard);
      setPlayerTurn(playerTurn === WHITE ? BLACK : WHITE);
      setMessage("Move successful!");
    } else {
      setMessage("Invalid move.");
    }
  };

  // Render the chessboard
  const renderBoard = () => {
    const rows = [];
    for (let y = 7; y >= 0; y--) {
      for (let x = 0; x < 8; x++) {
        const piece = gameboard[`${x},${y}`];
        const symbol = piece
          ? unicodePieces[piece.color][piece.type]
          : " ";
        rows.push(
          <div
            key={`${x},${y}`}
            className={`flex items-center justify-center border ${
              (x + y) % 2 === 0 ? "bg-gray-200" : "bg-gray-800"
            }`}
            style={{
              width: "12.5%", // 1/8th of the grid width
              height: "12.5%", // 1/8th of the grid height
            }}
            onClick={() => console.log(`Clicked on ${x}, ${y}`)}
          >
            {symbol}
          </div>
        );
      }
    }
    return rows;
  };
  
  return (
    <div className="flex flex-col items-center p-4">
      <h1 className="text-2xl font-bold mb-4">Chess Game</h1>
      <div
        className="grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(8, 1fr)",
          gridTemplateRows: "repeat(8, 1fr)",
          width: "384px", // Total board width
          height: "384px", // Total board height
        }}
      >
        {renderBoard()}
      </div>
      <p className="mt-4 text-lg">{message}</p>
      <input
        type="text"
        className="mt-4 p-2 border rounded"
        placeholder="Enter move (e.g., e2 e4)"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            const [start, end] = e.target.value
              .toLowerCase()
              .split(" ")
              .map((pos) =>
                `${pos.charCodeAt(0) - 97},${parseInt(pos[1], 10) - 1}`
              );
            handleMove(start, end);
            e.target.value = "";
          }
        }}
      />
    </div>
  );
};

export default ChessGame;
