
type GameHeaderProps = {
    score: number;
    moves: number;
    onNewGame: () => void;
}

export default function GameHeader({ score, moves, onNewGame }: GameHeaderProps) {
    return (
        <div id="game-header" className="bg-slate-900 px-16 py-6 border rounded-2xl border-slate-700 
        text-center hover:backdrop:brightness-110 transition-all duration-300">
            <h1 className="text-3xl font-semibold">🎮 Memory Card Game</h1>
            <div id="stats" className="flex justify-around mt-4">
                <div id="score" className="flex flex-col">
                    <span>Score: </span>
                    <span>{score}</span>
                </div>
                <div id="moves" className="flex flex-col">
                    <span>Moves: </span>
                    <span>{moves}</span>
                </div>
            </div>
            <button
                type="button"
                className="text-white mt-4 bg-linear-to-br from-purple-600 to-blue-500
                hover:brightness-110 active:translate-y-1 active:scale-[0.98] transition-all duration-100
                focus:outline-none font-medium rounded text-sm px-4 py-2.5 text-center
                leading-5 shadow-md active:shadow-sm select-none"
                onClick={onNewGame}
            >
                New Game
            </button>
        </div>
    )
}