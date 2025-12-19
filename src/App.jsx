import { useState } from "react";
import Die from "./components/Die";

function App() {
  const [dice, setDice] = useState(generateAllNewDice());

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
    <main className="bg-white w-100 h-100 rounded-[10px] p-5 flex flex-col justify-evenly items-center">
      <div className="grid grid-cols-5 grid-rows-2 gap-5">
        {dice.map((die) => (
          <Die key={die.id} die={die} handleClick={hold} />
        ))}
      </div>
      <button
        className="cursor-pointer bg-accent rounded-md text-white w-25 h-12 text-lg"
        onClick={rollDice}
      >
        Roll
      </button>
    </main>
  );
}

export default App;
