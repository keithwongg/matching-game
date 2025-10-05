import './Board.css'

export function Board({ tiles }) {
    return (
        <>
            <div className="board">
                {tiles}
            </div>
        </>
    )
}
