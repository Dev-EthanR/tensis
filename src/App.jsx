import { useState } from "react";
import Die from "./components/Die";

function App() {
  const [numbers, setNumbers] = useState(generateAllNewDice());
  function generateAllNewDice() {
    const diceArray = [];
    for (let i = 0; i < 10; i++) {
      const randomNumber = Math.ceil(Math.random() * 6);
      diceArray.push({ id: i, value: randomNumber, isHeld: false });
    }
    return diceArray;
  }

  return (
    <main className="bg-white w-100 h-100 rounded-[10px] p-5 flex flex-col justify-evenly items-center">
      <div className="grid grid-cols-5 grid-rows-2 gap-5">
        {numbers.map((num) => (
          <Die key={num.id} value={num.value} />
        ))}
      </div>
      <button
        className="cursor-pointer bg-accent rounded-md text-white w-25 h-12 text-lg"
        onClick={() => setNumbers(generateAllNewDice())}
      >
        Roll
      </button>
    </main>
  );
}

export default App;
