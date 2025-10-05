import './Tile.css'

export function Tile({ index, isFlipped, onClick, isWin, children }) {
    const rotateClass = getRotationClass(index);
    return (
        <>
            <div
                className={`div-${index + 1} tile ${rotateClass}`}
                id={"tile-" + index}
                onClick={onClick}
                draggable="false"
            >
                <div className={`tile-inner ${isFlipped ? "flipped" : ""} ${isWin ? "win" : ""}`}
                    style={{ "--flip-index": index }}
                >
                    <div className={`tile-front  ${isWin ? "win" : ""}`}>
                    </div>
                    <div className="tile-back">
                        <h1>{children}</h1>
                    </div>
                </div>
            </div>
        </>
    )
}

function getRotationClass(i) {
    if (i % 2 === 0) {
        return 'rotate-0'
    }
    return 'rotate-1'
}

// function getRandomRotationClass() {
//     const rotationClass = getRandomInt(1);
//     return `rotate-${rotationClass}`
// }

// // random generate number
// function getRandomInt(max) {
//     return Math.floor(Math.random() * max);
// }