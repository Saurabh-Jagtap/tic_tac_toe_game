import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import './App.css'

type BoardState = (Player | null)[]
type Player = "X" | "O"

interface WinningResult {
  winner: Player
  pattern: number[]
}

function App() {
  const initialBoardState: BoardState = [
    null, null, null,
    null, null, null,
    null, null, null,
  ]

  const [board, setBoard] = useState<(null | Player)[]>(initialBoardState)
  const [winner, setWinner] = useState<(WinningResult | null)>(null)
  const [currPlayer, setCurrPlayer] = useState<Player>("X")
  const [draw, setDraw] = useState(false)

  function handleCellClick(index: number) {
    if (winner || draw) return
    if (board[index] !== null) return

    const boardCopy = [...board]
    boardCopy[index] = currPlayer
    setBoard(boardCopy)

    const result = checkWinner(boardCopy)
    if (result) {
      setWinner(result)
      return
    }

    if (!boardCopy.includes(null)) {
      setDraw(true)
      return
    }

    setCurrPlayer(currPlayer === "X" ? "O" : "X")
  }

  function checkWinner(boardCopy: BoardState): WinningResult | null {
    const winnerPattern = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ]

    for (const pattern of winnerPattern) {
      const [a, b, c] = pattern
      if (boardCopy[a] && boardCopy[a] === boardCopy[b] && boardCopy[b] === boardCopy[c]) {
        return {
          winner: boardCopy[a],
          pattern
        }
      }
    }
    return null
  }

  function handleReset() {
    setBoard(initialBoardState)
    setCurrPlayer("X")
    setWinner(null)
    setDraw(false)
  }

  // Helper function to get strike-through line coordinates
  // const getStrikeCoordinates = (pattern: number[]) => {
  //   const patternStr = pattern.join(',');

  //   // Exact percentage coordinates for a perfect 1:1 square grid
  //   switch (patternStr) {
  //     case '0,1,2': return { x1: 5, y1: 16.5, x2: 95, y2: 16.5 }; // Top Row
  //     case '3,4,5': return { x1: 5, y1: 50, x2: 95, y2: 50 };     // Middle Row
  //     case '6,7,8': return { x1: 5, y1: 83.5, x2: 95, y2: 83.5 }; // Bottom Row
  //     case '0,3,6': return { x1: 16.5, y1: 5, x2: 16.5, y2: 95 }; // Left Col
  //     case '1,4,7': return { x1: 50, y1: 5, x2: 50, y2: 95 };     // Middle Col
  //     case '2,5,8': return { x1: 83.5, y1: 5, x2: 83.5, y2: 95 }; // Right Col
  //     case '0,4,8': return { x1: 8, y1: 8, x2: 92, y2: 92 };      // Diagonal \
  //     case '2,4,6': return { x1: 92, y1: 8, x2: 8, y2: 92 };      // Diagonal /
  //     default: return { x1: 0, y1: 0, x2: 0, y2: 0 };
  //   }
  // }

  const getStrikeLineClass = (pattern: number[]) => {
    const patternStr = pattern.join(',')

    switch (patternStr) {
      case '0,1,2':
        return 'top-[16.5%] left-[5%] w-[90%] h-1'

      case '3,4,5':
        return 'top-1/2 left-[5%] w-[90%] h-1 -translate-y-1/2'

      case '6,7,8':
        return 'bottom-[16.5%] left-[5%] w-[90%] h-1'

      case '0,3,6':
        return 'left-[16.5%] top-[5%] h-[90%] w-1'

      case '1,4,7':
        return 'left-1/2 top-[5%] h-[90%] w-1 -translate-x-1/2'

      case '2,5,8':
        return 'right-[16.5%] top-[5%] h-[90%] w-1'

      case '0,4,8':
        return 'top-1/2 left-1/2 w-[125%] h-1 -translate-x-1/2 -translate-y-1/2 rotate-45'

      case '2,4,6':
        return 'top-1/2 left-1/2 w-[125%] h-1 -translate-x-1/2 -translate-y-1/2 -rotate-45'

      default:
        return ''
    }
  }

  // const strikeCoords = winner ? getStrikeCoordinates(winner.pattern) : null
  const isWinnerX = winner?.winner === "X"
  // const isWinnerO = winner?.winner === "O"

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4 overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Main container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-5xl"
      >
        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center mb-6"
          >
            <h1 className="text-3xl md:text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-rose-400 mb-1">
              TIC-TAC-TOE
            </h1>
            <p className="text-slate-400 text-sm uppercase tracking-widest font-semibold">
              Master the Game
            </p>
          </motion.div>

          {/* Current Player Turn Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-4"
          >
            <div className="flex items-center justify-center gap-4">
              <div className="h-1 flex-1 bg-gradient-to-r from-transparent to-slate-700" />
              <div className="flex items-center gap-3">
                <span className="text-slate-400 text-xs uppercase tracking-wide font-semibold">
                  Turn:
                </span>
                <motion.div
                  key={currPlayer}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl ${currPlayer === "X"
                      ? "bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/50"
                      : "bg-gradient-to-br from-rose-500 to-rose-600 text-white shadow-lg shadow-rose-500/50"
                    }`}
                >
                  {currPlayer}
                </motion.div>
              </div>
              <div className="h-1 flex-1 bg-gradient-to-l from-transparent to-slate-700" />
            </div>
          </motion.div>

          {/* Game Board */}
          {/* Main Game Content */}
          <div className="flex flex-col lg:flex-row gap-6 items-center lg:items-start justify-center">
            {/* Left Side - Game Board */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="relative w-full max-w-[380px] aspect-square shrink-0"
            >
              {/* Game Grid */}
              <div className="grid grid-cols-3 gap-[2px] bg-slate-800/30 backdrop-blur-sm p-2 rounded-xl border border-white/5 relative z-0 w-full h-full">
                {board.map((cell, index) => {
                  const isWinningCell = winner?.pattern.includes(index)
                  const cellPlayer = board[index]
                  return (
                    <motion.button
                      key={index}
                      onClick={() => handleCellClick(index)}
                      whileHover={!winner && !draw ? { scale: 1.05 } : {}}
                      whileTap={!winner && !draw ? { scale: 0.95 } : {}}
                      // Animate handles the highlight pop and dimming non-winning cells
                      animate={
                        isWinningCell
                          ? { scale: [1, 1.15, 1.05], opacity: 1 }
                          : { scale: 1, opacity: winner && !isWinningCell ? 0.3 : 1 }
                      }
                      transition={{ duration: 0.3 }}
                      className={`relative aspect-square w-full rounded-lg font-black text-2xl md:text-3xl transition-colors duration-300 ${isWinningCell
                          ? cellPlayer === "X"
                            ? "bg-gradient-to-br from-indigo-500/60 to-indigo-600/60 border-2 border-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.5)] z-10"
                            : "bg-gradient-to-br from-rose-500/60 to-rose-600/60 border-2 border-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.5)] z-10"
                          : "bg-white/5 border border-white/10 hover:bg-white/10"
                        } ${!winner && !draw && "cursor-pointer"}`}
                      disabled={winner !== null || draw}
                    >
                      <AnimatePresence>
                        {cell && (
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={
                              isWinningCell
                                ? { scale: [1, 1.2, 1], rotate: [0, -10, 10, 0] }
                                : { scale: 1, rotate: 0 }
                            }
                            exit={{ scale: 0, rotate: 180 }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            className={`${cell === "X"
                                ? "bg-gradient-to-br from-indigo-400 to-indigo-500 text-white"
                                : "bg-gradient-to-br from-rose-400 to-rose-500 text-white"
                              } w-full h-full flex items-center justify-center rounded-xl shadow-lg`}
                          >
                            {cell}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  )
                })}
              </div>

              {/* Animated Strike-Through Line */}
              {/* {winner && strikeCoords && (
              <motion.svg
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="absolute inset-0 w-full h-full pointer-events-none z-20"
                viewBox="0 0 100 100"
              >
                <motion.line
                  x1={strikeCoords.x1}
                  y1={strikeCoords.y1}
                  x2={strikeCoords.x2}
                  y2={strikeCoords.y2}
                  stroke="#fbbf24"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
                  filter="drop-shadow(0 0 4px rgba(251, 191, 36, 0.8))"
                />
              </motion.svg>
            )} */}
              {winner && (
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className={`absolute bg-yellow-400 rounded-full z-20 origin-center shadow-[0_0_10px_rgba(250,204,21,0.8)]
      ${getStrikeLineClass(winner.pattern)}
    `}
                />
              )}
            </motion.div>
            {/* Right Side - Status & Controls */}
            <div className="w-full max-w-[280px] flex flex-col gap-4">
              {/* Game Status Messages */}
              <AnimatePresence>
                {winner && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5 }}
                    className="mb-3"
                  >
                    <div className={`text-center py-3 rounded-lg border-2 backdrop-blur-sm ${isWinnerX
                        ? "bg-indigo-500/20 border-indigo-400/50"
                        : "bg-rose-500/20 border-rose-400/50"
                      }`}>
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="text-5xl mb-2"
                      >
                        🎉
                      </motion.div>
                      <p className={`text-2xl md:text-3xl font-black ${isWinnerX ? "text-indigo-300" : "text-rose-300"
                        }`}>
                        Player {winner.winner} Wins!
                      </p>
                      <p className="text-slate-400 text-xs uppercase tracking-wide mt-1">
                        Victory achieved
                      </p>
                    </div>

                    {/* Confetti effect */}
                    {[...Array(20)].map((_, i) => (
                      <motion.div
                        key={i}
                        className={`fixed w-2 h-2 rounded-full pointer-events-none ${i % 2 === 0
                            ? "bg-indigo-400"
                            : "bg-rose-400"
                          }`}
                        initial={{
                          opacity: 1,
                          x: "50%",
                          y: "50%",
                          scale: 1,
                        }}
                        animate={{
                          opacity: 0,
                          x: `${50 + (Math.random() - 0.5) * 200}%`,
                          y: `${50 + Math.random() * 300}%`,
                          scale: 0,
                        }}
                        transition={{
                          duration: 2,
                          ease: "easeOut",
                          delay: i * 0.05,
                        }}
                      />
                    ))}
                  </motion.div>
                )}

                {draw && !winner && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5 }}
                    className="mb-3"
                  >
                    <div className="text-center py-3 rounded-lg border-2 bg-amber-500/20 border-amber-400/50 backdrop-blur-sm">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 3 }}
                        className="text-3xl mb-1 inline-block"
                      >
                        🤝
                      </motion.div>
                      <p className="text-2xl md:text-3xl font-black text-amber-300">
                        It's a Draw!
                      </p>
                      <p className="text-slate-400 text-xs uppercase tracking-wide mt-1">
                        Well played, both players
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Reset Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex justify-center"
              >
                <motion.button
                  onClick={handleReset}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative px-6 py-2 bg-gradient-to-r from-indigo-500 to-rose-500 text-white font-bold text-sm uppercase tracking-wider rounded-lg shadow-lg shadow-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/70 transition-all duration-300 flex items-center gap-2"
                >
                  <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                  <span>New Game</span>
                </motion.button>
              </motion.div>
            </div>
          </div>



          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-4"
          >
            <p className="text-slate-500 text-xs uppercase tracking-widest leading-tight">
              Built with React, Tailwind & Framer Motion
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating background elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0],
        }}
        transition={{ repeat: Infinity, duration: 8 }}
        className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          y: [0, 20, 0],
          x: [0, -10, 0],
        }}
        transition={{ repeat: Infinity, duration: 10 }}
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-rose-500/20 rounded-full blur-3xl pointer-events-none"
      />
    </div>
  )
}

export default App