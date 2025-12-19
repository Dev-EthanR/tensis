import { useState } from "react";
import { useWindowSize } from "react-use";
import Confetti from "react-confetti";
import Die from "./components/Die";

function App() {
  const [dice, setDice] = useState(() => generateAllNewDice());
  const { width, height } = useWindowSize();

  let gameWon = false;
  if (
    dice.every((die) => die.isHeld) &&
    dice.every((die) => die.value === dice[0].value)
  ) {
    gameWon = true;
  }

  function generateAllNewDice() {
    const diceArray = [];

    for (let i = 0; i < 10; i++) {
      const randomNumber = Math.ceil(Math.random() * 6);
      const data = { id: i, value: randomNumber, isHeld: false };
      diceArray.push(data);
    }
    return diceArray;
  }

  function hold(id) {
    setDice((prev) =>
      prev.map((die) => (die.id === id ? { ...die, isHeld: !die.isHeld } : die))
    );
  }

  function rollDice() {
    setDice((prev) =>
      prev.map((die) =>
        die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
      )
    );
  }

  return (
    <>
      {gameWon && <Confetti width={width} height={height} />}
      <main className="bg-white w-100 h-100 rounded-[10px] p-5 flex flex-col justify-evenly items-center">
        <div className="text-center max-w-65">
          <h1 className="text-[40px] font-semibold">Tenzies</h1>
          <p className="text-[#4A4E74] text-sm">
            Roll until all dice are the same. Click each die to freeze it at its
            current value between rolls.
          </p>
        </div>
        <div className="grid grid-cols-5 grid-rows-2 gap-5 mb-4">
          {dice.map((die) => (
            <Die key={die.id} die={die} handleClick={hold} />
          ))}
        </div>
        <button
          className="cursor-pointer bg-accent rounded-md text-white w-25 h-12 text-lg"
          onClick={rollDice}
        >
          {gameWon ? "New Game" : "Roll"}
        </button>
      </main>
    </>
  );
}

export default App;
