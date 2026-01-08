import Die from "./components/Die";
import { useState, useRef, useEffect } from "react"
import { nanoid } from "nanoid"
import Confetti from "react-confetti"

export default function App() {
    const [dice, setDice] = useState(() => generateAllNewDice())
    const buttonRef = useRef(null)


    function generateAllNewDice() {
        return new Array(10)
            .fill(0)
            .map(() => ({
                value: Math.ceil(Math.random() * 6),
                isHeld: false,
                id: nanoid()
            }))
    }

    let gameWon = dice.every(die => die.isHeld) &&
        dice.every(die => die.value === dice[0].value)

    useEffect(() => {
        if (gameWon) {
            buttonRef.current.focus()
        }
    }, [gameWon])

    function rollDice() {
        setDice(prevDice =>
            prevDice.map(dieObj => (
                dieObj.isHeld ? dieObj : { ...dieObj, value: Math.ceil(Math.random() * 6) }
            ))
        )
    }

    function onButtonClick(key) {
        setDice(prevDice => (
            prevDice.map(dieObj => {
                if (dieObj.id === key) {
                    return { ...dieObj, isHeld: !dieObj.isHeld }
                }
                return dieObj
            })
        ))
    }

    function resetDice() {
        setDice(generateAllNewDice())
        gameWon = false
    }

    const diceElements = dice.map(dieObj => <Die key={dieObj.id} value={dieObj.value} isHeld={dieObj.isHeld} onClick={() => onButtonClick(dieObj.id)} />)

    return (
        <main>
            {gameWon && <Confetti />}
            <div aria-live="polite" className="sr-only">
                {gameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
            </div>
            <h1 className="title">Tenzies</h1>
            <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
            <div className="dice-container">
                {diceElements}
            </div>
            {gameWon ? <button ref={buttonRef} className="roll-dice" onClick={resetDice}>Reset</button> : <button ref={buttonRef} className="roll-dice" onClick={rollDice}>Roll</button>}
        </main>
    )
}