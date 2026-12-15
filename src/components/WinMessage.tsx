export default function WinMessage({ moves }: { moves: number }) {
    return (
        <div className="bg-slate-900 px-16 py-6 border rounded-2xl border-slate-700 
        text-center hover:backdrop:brightness-110 transition-all duration-300 mt-4">
            <h2 className="text-2xl font-bold ">Congratulations!</h2>
            <p>You have matched all the cards in <span className="font-bold text-purple-300">{moves}</span> moves!</p>
        </div>
    );
}