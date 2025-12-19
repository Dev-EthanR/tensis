const Die = ({ die, handleClick }) => {
  return (
    <button
      className={`shadow-black shadow-sm/15 w-12.5 h-12.5 rounded-[10px] text-[1.75rem] font-bold cursor-pointer 
    ${die.isHeld ? "bg-selected" : "bg-white"}`}
      aria-pressed={die.isHeld}
      onClick={() => handleClick(die.id)}
      aria-label={`Die with value ${die.value}, ${
        die.isHeld ? "held" : "not hled"
      }`}
    >
      {die.value}
    </button>
  );
};

export default Die;
