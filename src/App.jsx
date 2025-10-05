import './App.css'
import { useState, useRef, useEffect } from 'react'
import { Tile } from './components/Tile'

function App() {
  const size = 16 // 4*4
  const [data, setData] = useState(randomGenerateTilesData(size))
  const pairs = useRef([])
  const [scoredPairs, setScoredPairs] = useState([])
  const unFlipTimer = useRef()
  const [score, setScore] = useState(0)
  const board = useRef(null)
  const replay = useRef(null)
  const [win, setWin] = useState(false)

  useEffect(() => {
    let interval = setInterval(() => {
      evaluateMatches()
    }, 100)
    return () => clearInterval(interval)
  }, [!win])

  useEffect(() => {
    // show you win
    setTimeout(() => {
      console.log(`ranwin`)
      runWin()
    }, 500);
  }, [scoredPairs])

  function evaluateMatches() {
    console.log(`pairs: ${JSON.stringify(pairs.current)} | scored: ${JSON.stringify(scoredPairs)} | score: ${score}`)
    if (pairs.current.length === 2) {
      cancelUnFlipTimer()
      matchOrFlipSelectedPairs()
      pairs.current = []
    }
  }

  function runWin() {
    if (scoredPairs.length !== 16) {
      return
    }

    setWin(true)
    pairs.current = [] // stop the intervals

    // show replay button after 3 seconds
    setTimeout(() => {
      board.current.classList.add('hide')
      console.log(`board.current: ${board.current.classList}`)
      replay.current.classList.remove('hide')
      console.log(`replay.current: ${replay.current.classList}`)

      setData(randomGenerateTilesData(size))
      pairs.current = []
      setScoredPairs([])
      unFlipTimer.current = undefined
      setScore(0)
    }, 4000)

  }

  function cancelUnFlipTimer() {
    if (unFlipTimer.current !== undefined) {
      clearTimeout(unFlipTimer.current)
      unFlipTimer.current = undefined
    }
  }

  function matchOrFlipSelectedPairs() {
    const [id1, id2] = pairs.current
    let first = data.find(d => d.id === id1)
    let second = data.find(d => d.id === id2)
    let matched = first.val == second.val
    if (matched) {
      setScoredPairs(prev => [...prev, id1, id2])
      setScore(score => score + 1)
      setData(prev => prev.map((d) => {
        return (d.id === first.id || d.id === second.id)
          ? { ...d, isMatched: true, isFlipped: true }
          : d
      }))
    } else {
      setTimeout(() => {
        setData(prev => prev.map((d) => {
          return (d.id === first.id || d.id === second.id)
            ? { ...d, isMatched: false, isFlipped: false }
            : d
        }))
      }, 1000)
    }
  }

  function generateTiles() {
    if (data === undefined) {
      return
    }
    let tiles = []
    for (let i = 0; i < data.length; i++) {
      tiles.push(
        <Tile
          key={"tilekey-" + data[i].id}
          index={data[i].id}
          isFlipped={data[i].isFlipped}
          onClick={() => flipOrNotFlip(data[i].id)}
          isWin={win}
        >
          {data[i].val}
        </Tile>
      )
    }
    return tiles
  }

  function flipOrNotFlip(id) {
    let t = data.find(d => d.id === id)
    let inPairs = pairs.current.find(i => i === id) === id
    let cannotFlip = t.isMatched || inPairs || pairs.current.length >= 2
    if (cannotFlip) {
      return
    }
    flipCard(id)
    pairs.current.push(id)
    unFlipCardAfterSetDuration(id)
  }

  function flipCard(id) {
    setData(prevData => prevData.map((d) => {
      return d.id === id
        ? { ...d, isFlipped: true }
        : d
    }))
  }

  function unFlipCardAfterSetDuration(id) {
    /*
     * only need to animate the first card
     * because the 2nd card is already handled
     * by the matching function
     */
    if (pairs.current.length >= 2) {
      return
    }
    unFlipTimer.current = setTimeout(() => {
      setData(prevData => prevData.map((d) => {
        return d.id === id
          ? { ...d, isFlipped: false }
          : d
      }))
      pairs.current = pairs.current.filter((pid) => pid !== id)
    }, 2000);
  }

  function replayGame() {
    setWin(false)
    replay.current.classList.add('hide')
    board.current.classList.remove('hide')
  }

  return (
    <>
      <div id="app">
        <div className="title">
          <h1>Match the Pairs!</h1>
          <div className="spriteContainer">
            <div className="dash"></div>
          </div>
        </div>
        <div className="score-header">
          <h2>{win ? "You Win" : `Score: ${score}`}</h2>
        </div>
        <div className="board" ref={board}>
          {generateTiles()}
        </div>
        <div className="replay hide" ref={replay}>
          <button onClick={replayGame} >Replay?</button>
        </div>
      </div>
    </>
  )

}
export default App

function randomGenerateTilesData(size) {
  let tiles = [];
  let fullList = []
  for (let i = 0; i < Math.floor(size / 2); i++) {
    let char = String.fromCharCode(65 + i) // A, B, C, D ...
    // push 2 for pairs
    fullList.push(char)
    fullList.push(char)
  }
  fullList = shuffle(fullList)
  for (let i = 0; i < fullList.length; i++) {
    tiles.push(
      {
        id: i,
        val: fullList[i],
        isFlipped: false,
        isMatched: false
      }
    )
  }
  return tiles
}

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}