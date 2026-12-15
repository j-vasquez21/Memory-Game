export default function WinMessage({ moves }: { moves: number }) {
    return (
        <div>
            <h2>Congratulations!</h2>
            <p>You have matched all the cards in {moves} moves!</p>
        </div>
    );
}