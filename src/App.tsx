import { useState } from "react";

type Square = string | null;

function Square({
  value,
  onSquareClick,
  mini,
}: {
  value: string | null;
  onSquareClick: () => void;
  mini: boolean;
}) {
  return (
    <button
      className={
        "cursor-pointer font-bold bg-gray-800 rounded-md " +
        (mini ? "text-xs size-6" : "text-4xl sm:text-6xl size-20 sm:size-32")
      }
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

function Board({
  xIsNext,
  squares,
  onPlay,
  mini = false,
}: {
  xIsNext?: boolean;
  squares: Square[];
  onPlay?: (squares: Square[]) => void;
  mini?: boolean;
}) {
  function handleClick(i: number) {
    if (squares[i] || calculateWinner(squares) || mini) return;

    const newSquares = [...squares];
    newSquares[i] = xIsNext ? "X" : "O";
    onPlay!(newSquares);
  }

  return (
    <div
      className={"grid grid-cols-3 size-fit " + (mini ? "gap-0.5" : "gap-3")}
    >
      {squares.map((square, i) => (
        <Square
          key={i}
          value={square}
          mini={mini}
          onSquareClick={() => handleClick(i)}
        />
      ))}
    </div>
  );
}

export default function Game() {
  const blankBoard: Square[] = Array.from({ length: 9 });
  const [history, setHistory] = useState<Square[][]>([blankBoard]);
  const [currentMove, setCurrentMove] = useState<number>(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(newSquares: Square[]) {
    const nextHistory = [...history.slice(0, currentMove + 1), newSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove: number) {
    setCurrentMove(nextMove);
  }

  function resetGame() {
    setHistory([blankBoard]);
    setCurrentMove(0);
  }

  const winner = calculateWinner(history[currentMove]);
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else if (history.length === 10) {
    status = "Tied!";
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  return (
    <main className="container mx-auto flex flex-col items-center gap-12 my-24 relative px-5">
      <div className="flex flex-col items-center gap-8 sm:gap-16">
        <p className="text-3xl sm:text-5xl font-bold text-center">{status}</p>
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
        <button
          className="px-12 py-4 bg-gray-800 rounded-2xl text-xl"
          onClick={() => resetGame()}
        >
          Reset
        </button>
      </div>
      <div className="text-center xl:absolute right-0 2xl:right-[8%] top-[15%] outline outline-gray-700 p-8 rounded-md">
        <p className="text-3xl font-bold inline-flex flex-col sm:items-end gap-1 sm:flex-row sm:gap-4">
          History
          <small className="text-sm text-gray-500">(Click to jump)</small>
        </p>
        <ol className="text-xl grid justify-center sm:grid-cols-2 gap-2 mt-5">
          {history.map((_, move) => {
            if (move == 0) return;

            return (
              <li key={move}>
                <button
                  className="cursor-pointer flex gap-5 p-4 transition-colors duration-300 hover:bg-gray-700/80 rounded-md"
                  onClick={() => jumpTo(move)}
                >
                  {move}.
                  <Board mini squares={history[move]} />
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </main>
  );
}

function calculateWinner(squares: Square[]): string | null {
  const lines: number[][] = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] == squares[b] && squares[a] == squares[c]) {
      return squares[a];
    }
  }
  return null;
}
