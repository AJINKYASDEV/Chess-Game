import React, { useState, useEffect, useRef } from "react";
import movePath from "./assets/audio/pices.mp3";
import winnerPath from "./assets/audio/winner.mp3";
import blackPawnPath from "./assets/image/blackPawn.png";
import blackKnightPath from "./assets/image/blackKnight.png";
import blackBishopPath from "./assets/image/blackBishop.png";
import blackRookPath from "./assets/image/blackRook.png";
import blackQueenPath from "./assets/image/blackQueen.png";
import blackKingPath from "./assets/image/blackKing.png";
import whitePawnPath from "./assets/image/whitePawn.png";
import whiteKnightPath from "./assets/image/whiteKnight.png";
import whiteBishopPath from "./assets/image/whiteBishop.png";
import whiteRookPath from "./assets/image/whiteRook.png";
import whiteQueenPath from "./assets/image/whiteQueen.png";
import whiteKingPath from "./assets/image/whiteKing.png";
import confetti from "canvas-confetti";

// Initialize the chess board
const initializeBoard = () => {
  const board = Array(8).fill(null).map(() => Array(8).fill(null));
  board[0] = ["r", "n", "b", "k", "q", "b", "n", "r"]; // Black pieces
  board[1] = Array(8).fill("p"); // Black pawns
  board[6] = Array(8).fill("P"); // White pawns
  board[7] = ["R", "N", "B", "K", "Q", "B", "N", "R"]; // White pieces
  return board;
};

// Mapping of piece types to their corresponding image paths
const pieceImages = {
  r: blackRookPath,
  n: blackKnightPath,
  b: blackBishopPath,
  q: blackKingPath,
  k: blackQueenPath,
  p: blackPawnPath,
  R: whiteRookPath,
  N: whiteKnightPath,
  B: whiteBishopPath,
  Q: whiteKingPath,
  K: whiteQueenPath,
  P: whitePawnPath,
};

// Movement logic for each piece
const isValidKingMove = (start, end, board, turn) => {
  if (start[0] === end[0] && start[1] === end[1]) {
    return false; // Prevent self-move
  }  
  const [startRow, startCol] = start;
  const [endRow, endCol] = end;
  const rowDiff = Math.abs(startRow - endRow);
  const colDiff = Math.abs(startCol - endCol);

  if (rowDiff <= 1 && colDiff <= 1) {
    const targetSquare = board[endRow][endCol];
    if (!targetSquare || (turn === "white" ? /[a-z]/.test(targetSquare) : /[A-Z]/.test(targetSquare))) {
      return true;
    }
  }
  return false;
};

const isValidQueenMove = (start, end, board, turn) => {
  if (start[0] === end[0] && start[1] === end[1]) {
    return false; // Prevent self-move
  }
  return (
    isValidRookMove(start, end, board, turn) || 
    isValidBishopMove(start, end, board, turn)
  );
};

const isValidRookMove = (start, end, board, turn) => {
  // Destructure the starting and ending positions
  const [startRow, startCol] = start;
  const [endRow, endCol] = end;

  // Validate the inputs
  if (
    startRow === endRow && startCol === endCol // Prevent self-move
  ) {
    return false;
  }

  const piece = board[startRow][startCol];
  const target = board[endRow][endCol];

  // Check if there is a piece at the starting position
  if (!piece) {
    console.log("No piece at the starting position.");
    return false; // No piece to move
  }

  // Check if the piece belongs to the current turn
  if (turn === "white" && !/[A-Z]/.test(piece)) {
    console.log("The piece does not belong to white's turn.");
    return false;
  }
  if (turn === "black" && !/[a-z]/.test(piece)) {
    console.log("The piece does not belong to black's turn.");
    return false;
  }

  // Check if the move is in a straight line (either row or column)
  if (startRow !== endRow && startCol !== endCol) {
    console.log("Rook moves only in straight lines.");
    return false; // Not a valid rook move
  }

  // Check for obstructions in the path
  const directionRow = endRow === startRow ? 0 : (endRow - startRow) / Math.abs(endRow - startRow);
  const directionCol = endCol === startCol ? 0 : (endCol - startCol) / Math.abs(endCol - startCol);

  let currentRow = startRow + directionRow;
  let currentCol = startCol + directionCol;

  while (currentRow !== endRow || currentCol !== endCol) {
    if (board[currentRow][currentCol]) {
      console.log(`Path obstructed at (${currentRow}, ${currentCol}).`);
      return false; // Path is obstructed
    }
    currentRow += directionRow;
    currentCol += directionCol;
  }

  // Prevent capturing a piece of the same color
  if (target && ((turn === "white" && /[A-Z]/.test(target)) || (turn === "black" && /[a-z]/.test(target)))) {
    console.log("Cannot capture a piece of the same color.");
    return false;
  }

  console.log("Move is valid.");
  return true; // Valid rook move
};

const isValidBishopMove = (start, end, board, turn) => {
  // Destructure the starting and ending positions
  const [startRow, startCol] = start;
  const [endRow, endCol] = end;

  // Validate the inputs
  if (startRow === endRow && startCol === endCol) {
    return false; // Prevent self-move
  }

  const piece = board[startRow][startCol];
  const target = board[endRow][endCol];

  // Check if there is a piece at the starting position
  if (!piece) {
    console.log("No piece at the starting position.");
    return false; // No piece to move
  }

  // Check if the piece belongs to the current turn
  if (turn === "white" && !/[A-Z]/.test(piece)) {
    console.log("The piece does not belong to white's turn.");
    return false;
  }
  if (turn === "black" && !/[a-z]/.test(piece)) {
    console.log("The piece does not belong to black's turn.");
    return false;
  }

  // Check if the move is diagonal
  if (Math.abs(startRow - endRow) !== Math.abs(startCol - endCol)) {
    console.log("Bishop moves only diagonally.");
    return false; // Not a valid bishop move
  }

  // Check for obstructions in the path
  const directionRow = (endRow - startRow) / Math.abs(endRow - startRow);
  const directionCol = (endCol - startCol) / Math.abs(endCol - startCol);

  let currentRow = startRow + directionRow;
  let currentCol = startCol + directionCol;

  while (currentRow !== endRow || currentCol !== endCol) {
    if (board[currentRow][currentCol]) {
      console.log(`Path obstructed at (${currentRow}, ${currentCol}).`);
      return false; // Path is obstructed
    }
    currentRow += directionRow;
    currentCol += directionCol;
  }

  // Prevent capturing a piece of the same color
  if (target && ((turn === "white" && /[A-Z]/.test(target)) || (turn === "black" && /[a-z]/.test(target)))) {
    console.log("Cannot capture a piece of the same color.");
    return false;
  }

  console.log("Move is valid.");
  return true; // Valid bishop move
};

const isValidKnightMove = (start, end, board, turn) => {
  // Destructure the starting and ending positions
  const [startRow, startCol] = start;
  const [endRow, endCol] = end;

  // Validate the inputs
  if (!Array.isArray(start) || !Array.isArray(end) || start.length !== 2 || end.length !== 2) {
    console.log("Invalid input: start and end must be arrays of length 2.");
    return false;
  }

  // Ensure indices are within bounds
  if (
    startRow < 0 || startRow >= 8 || startCol < 0 || startCol >= 8 ||
    endRow < 0 || endRow >= 8 || endCol < 0 || endCol >= 8
  ) {
    console.log("Indices out of bounds.");
    return false;
  }

  const piece = board[startRow][startCol];
  const target = board[endRow][endCol];

  // Check if there is a piece at the starting position
  if (!piece) {
    console.log("No piece at the starting position.");
    return false;
  }

  // Check if the piece belongs to the current turn
  if (turn === "white" && !/[A-Z]/.test(piece)) {
    console.log("The piece does not belong to white's turn.");
    return false;
  }
  if (turn === "black" && !/[a-z]/.test(piece)) {
    console.log("The piece does not belong to black's turn.");
    return false;
  }

  // Check if the move is a valid L-shape for a knight
  const rowDiff = Math.abs(startRow - endRow);
  const colDiff = Math.abs(startCol - endCol);
  if (!((rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2))) {
    console.log("Invalid knight move. Knights move in an L-shape.");
    return false;
  }

  // Prevent capturing a piece of the same color
  if (target && ((turn === "white" && /[A-Z]/.test(target)) || (turn === "black" && /[a-z]/.test(target)))) {
    console.log("Cannot capture a piece of the same color.");
    return false;
  }

  console.log("Move is valid.");
  return true; // Valid knight move
};

const isValidPawnMove = (start, end, board, turn) => {
  if (start[0] === end[0] && start[1] === end[1]) {
    return false; // Prevent self-move
  }

  const [startRow, startCol] = start;
  const [endRow, endCol] = end;

  const direction = turn === "white" ? -1 : 1;
  const startingRow = turn === "white" ? 6 : 1;

  if (startCol === endCol) {
    // Move forward one square
    if (endRow === startRow + direction && !board[endRow][endCol]) {
      return true;
    }
    // Move forward two squares on the first move
    if (
      startRow === startingRow &&
      endRow === startRow + 2 * direction &&
      !board[endRow][endCol] &&
      !board[startRow + direction][endCol]
    ) {
      return true;
    }
  } else if (Math.abs(startCol - endCol) === 1 && endRow === startRow + direction) {
    // Diagonal capture
    const targetSquare = board[endRow][endCol];
    if (
      targetSquare &&
      (turn === "white" ? /[a-z]/.test(targetSquare) : /[A-Z]/.test(targetSquare))
    ) {
      return true;
    }
  }
  return false;
};

const isValidMove = (piece, start, end, board, turn) => {
  const lowerPiece = piece.toLowerCase();
  switch (lowerPiece) {
    case "k": // King
      return isValidKingMove(start, end, board, turn);
    case "q": // Queen
      return isValidQueenMove(start, end, board, turn);
    case "r": // Rook
      return isValidRookMove(start, end, board, turn);
    case "b": // Bishop
      return isValidBishopMove(start, end, board, turn);
    case "n": // Knight
      return isValidKnightMove(start, end, board, turn);
    case "p": // Pawn
      return isValidPawnMove(start, end, board, turn);
    default:
      return false;
  }
};

const hasValidMoves = (board, turn) => {
  for (let startRow = 0; startRow < 8; startRow++) {
    for (let startCol = 0; startCol < 8; startCol++) {
      const piece = board[startRow][startCol];
      if (piece && (turn === "white" ? /[A-Z]/.test(piece) : /[a-z]/.test(piece))) {
        for (let endRow = 0; endRow < 8; endRow++) {
          for (let endCol = 0; endCol < 8; endCol++) {
            if (
              isValidMove(
                piece,
                [startRow, startCol],
                [endRow, endCol],
                board,
                turn
              )
            ) {
              return true;
            }
          }
        }
      }
    }
  }
  return false;
};

// AI logic
const aiMove = (board, turn) => {
  if (!Array.isArray(board) || board.length !== 8 || board.some(row => !Array.isArray(row) || row.length !== 8)) {
    throw new Error("Invalid board structure");
  }

  const moves = [];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if (row < 0 || row >= 8 || col < 0 || col >= 8) continue;

      const piece = board[row][col];
      if (piece && ((turn === "white" && piece === piece.toUpperCase()) || (turn === "black" && piece === piece.toLowerCase()))) {
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            if (r < 0 || r >= 8 || c < 0 || c >= 8) continue;

            let validMove = false;
            if (piece.toLowerCase() === "k") validMove = isValidKingMove([row, col], [r, c], board, turn);
            if (piece.toLowerCase() === "q") validMove = isValidQueenMove([row, col], [r, c], board, turn);
            if (piece.toLowerCase() === "r") validMove = isValidRookMove([row, col], [r, c], board, turn);
            if (piece.toLowerCase() === "b") validMove = isValidBishopMove([row, col], [r, c], board, turn);
            if (piece.toLowerCase() === "n") validMove = isValidKnightMove([row, col], [r, c], board, turn);
            if (piece.toLowerCase() === "p") validMove = isValidPawnMove([row, col], [r, c], board, turn);

            if (validMove) {
              moves.push({ from: [row, col], to: [r, c] });
            }
          }
        }
      }
    }
  }

  if (moves.length > 0) {
    const randomMove = moves[Math.floor(Math.random() * moves.length)];
    return randomMove;
  }
  return null;
};

// Main Chess Component
const Chess = () => {
  const [board, setBoard] = useState(initializeBoard());
  const [turn, setTurn] = useState("white");
  const [winner, setWinner] = useState(null);
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [gameOver, setGameOver] = React.useState(false);
  const [gameMode, setGameMode] = useState(null);
  const audioContext = useRef(null); // AudioContext reference
  const sounds = useRef({}); // Store loaded sounds\

  // Preload all the game sounds using AudioContext
      const preloadAudio = () => {
        audioContext.current = new (window.AudioContext || window.webkitAudioContext)(); // Create AudioContext
    
        const loadAudio = async (url) => {
          const response = await fetch(url);
          const arrayBuffer = await response.arrayBuffer();
          return audioContext.current.decodeAudioData(arrayBuffer);
        };
    
        // Object to map sound keys to their file paths
        const soundPaths = {
          move: movePath,
          winner: winnerPath,
        };
    
        // Preload all sounds
        Object.keys(soundPaths).forEach(async (key) => {
          const buffer = await loadAudio(soundPaths[key]);
          sounds.current[key] = buffer;
        });
      };
    
      // Play a sound using the decoded buffer from preload
      const playSound = (soundKey) => {
        if (sounds.current[soundKey]) {
          const source = audioContext.current.createBufferSource();
          source.buffer = sounds.current[soundKey];
          source.connect(audioContext.current.destination);
          source.start(0);
        }
      };
    
      // Effect hook to preload sounds when component mounts
      useEffect(() => {
        preloadAudio();
      }, []);
    
      useEffect(() => {
    
        // Cleanup function to stop the music when the component unmounts or game is over
        return () => {
          // Cleanup sound sources
          if (audioContext.current) {
            audioContext.current.close();
          }
        };
      }, []); // This effect runs once when the component mounts
    // Confetti Effect
    const triggerConfetti = () => {
      const duration = 15 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    
      function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
      }
    
      const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();
    
        if (timeLeft <= 0) {
          return clearInterval(interval);
        }
    
        const particleCount = 50 * (timeLeft / duration);
    
        confetti(
          Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          })
        );
        confetti(
          Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          })
        );
      }, 250);
    };

  useEffect(() => {
    if (gameMode === "single" && turn === "black") {
      const move = aiMove(board, turn);
      if (move) {
        handleMove(move.from, move.to);
      }
    }
  }, [turn, gameMode, board]);

  const handleMove = (start, end) => {
    if (gameOver) return; // Prevent any moves if the game is over
  
    const [startRow, startCol] = start;
    const [endRow, endCol] = end;
  
    const piece = board[startRow][startCol];
    if (!piece) return; // No piece to move
  
    const newBoard = board.map(row => [...row]);
    const promotionRow = turn === "white" ? 0 : 7;
  
    if (isValidMove(piece, start, end, board, turn)) {
      // Handle pawn promotion
      if (piece.toLowerCase() === "p" && endRow === promotionRow) {
        const promotedPiece = prompt(
          "Pawn promotion! Choose a piece (Q, R, B, N):",
          "Q"
        ).toUpperCase();
  
        // Ensure valid choice
        const validChoices = ["Q", "R", "B", "N"];
        newBoard[endRow][endCol] = validChoices.includes(promotedPiece)
          ? (turn === "white" ? promotedPiece : promotedPiece.toLowerCase())
          : (turn === "white" ? "Q" : "q"); // Default to queen if input is invalid
      } else {
        // Regular move
        newBoard[endRow][endCol] = newBoard[startRow][startCol];
      }
      newBoard[startRow][startCol] = null; // Clear the starting square
  
      // Check if the move results in the capture of the king
      const opponentKing = turn === "white" ? "k" : "K";
      let kingExists = false;
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          if (newBoard[row][col] === opponentKing) {
            kingExists = true;
            break;
          }
        }
        if (kingExists) break;
      }
  
      setBoard(newBoard);
  
      if (!kingExists) {
        setGameOver(true); // End the game
        setWinner(turn === "white" ? "White" : "Black");
        return; // Stop the game if the king is captured
      }
  
      const nextTurn = turn === "white" ? "black" : "white";
      setTurn(nextTurn);
  
      // Check for check and checkmate
      if (isKingInCheck(newBoard, nextTurn)) {
        if (!hasValidMoves(newBoard, nextTurn)) {
          setGameOver(true); // End the game
          setWinner(turn === "white" ? "White" : "Black");
        }
      }
    }
  };  
  
  const isKingInCheck = (board, turn) => {
    const king = turn === "white" ? "K" : "k";
    let kingPosition = null;
  
    // Find the king's position
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        if (board[row][col] === king) {
          kingPosition = [row, col];
          break;
        }
      }
    }
  
    if (!kingPosition) return true; // King is captured
  
    // Check if any opponent piece can move to the king's position
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const piece = board[row][col];
        if (piece && (turn === "white" ? /[a-z]/.test(piece) : /[A-Z]/.test(piece))) {
          const opponentTurn = turn === "white" ? "black" : "white";
          if (isValidMove(piece, [row, col], kingPosition, board, opponentTurn)) {
            return true; // King is in check
          }
        }
      }
    }
  
    return false;
  };        

  const handleCellClick = (row, col) => {
    if (selectedPiece) {
      const [startRow, startCol] = selectedPiece;
      const piece = board[startRow][startCol];
      playSound("move");
  
      let validMove = false;
      if (piece.toLowerCase() === "k") validMove = isValidKingMove([startRow, startCol], [row, col], board, turn);
      if (piece.toLowerCase() === "q") validMove = isValidQueenMove([startRow, startCol], [row, col], board);
      if (piece.toLowerCase() === "r") validMove = isValidRookMove([startRow, startCol], [row, col], board);
      if (piece.toLowerCase() === "b") validMove = isValidBishopMove([startRow, startCol], [row, col], board);
      if (piece.toLowerCase() === "n") validMove = isValidKnightMove([startRow, startCol], [row, col], board);
      if (piece.toLowerCase() === "p") validMove = isValidPawnMove([startRow, startCol], [row, col], board, turn);
  
      if (validMove) {
        handleMove(selectedPiece, [row, col]);
        setSelectedPiece(null); // Deselect after moving
      } else {
        setSelectedPiece(null); // Deselect if the move is invalid
      }
    } else {
      // If no piece is selected, select the clicked piece if it's the correct turn
      const piece = board[row][col];
      if (piece && ((turn === "white" && piece === piece.toUpperCase()) || (turn === "black" && piece === piece.toLowerCase()))) {
        setSelectedPiece([row, col]);
      }
    }
  };  

  const StartPopup = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="p-4 bg-white rounded-md">
        <h2 className="mb-4 text-xl font-bold">Select Game Mode</h2>
        <button className="block w-full py-2 mb-2 text-white bg-blue-500 rounded-md" onClick={() => setGameMode("single")}>
          Single Player
        </button>
        <button className="block w-full py-2 text-white bg-green-500 rounded-md" onClick={() => setGameMode("multi")}>
          Multiplayer
        </button>
      </div>
    </div>
  );

  const WinnerPopup = ({ winner }) => {
    playSound("winner");
    triggerConfetti();
  
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="p-4 bg-white rounded-md">
          <h2 className="mb-4 text-xl font-bold">{`King Captured!`}</h2>
          <p className="font-bold text-md">Congratulations, {winner}! The game is over.</p><p>Prowed by Edunest Solutions</p>
          <p className="font-bold text-md">For more games visit our website</p>
          <button
            onClick={() => window.location.reload()}
            className="block w-full py-2 text-white bg-green-500 rounded-md"
          >
            Restart
          </button>
        </div>
      </div>
    );
  };  

  return (
    <div className="flex justify-center items-center h-[100vh] relative">
      {gameMode === null && <StartPopup />}
      {winner && <WinnerPopup />}
      <div className="grid grid-cols-8 gap-0 border-2 border-black">
        {board.map((row, rowIndex) =>
          row.map((cell, colIndex) => {
            const isLightSquare = (rowIndex + colIndex) % 2 === 0;
            return (
                <div
                key={`${rowIndex}-${colIndex}`}
                className={`w-16 h-16 ${isLightSquare ? "bg-white" : "bg-gray-500"} flex justify-center items-center ${selectedPiece && selectedPiece[0] === rowIndex && selectedPiece[1] === colIndex ? "border-4 border-blue-500" : ""}`}
                onClick={() => handleCellClick(rowIndex, colIndex)}
              >
                {cell && (
                  <img
                    src={pieceImages[cell]}
                    alt={cell}
                    className="object-contain w-full h-full"
                  />
                )}
              </div>              
            );
          })
        )}
      </div>
    </div>
  );
};

export default Chess;
