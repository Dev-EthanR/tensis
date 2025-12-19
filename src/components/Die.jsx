const Die = ({ die, handleClick }) => {
  return (
    <button
      className={`shadow-black shadow-sm/15 w-12.5 h-12.5 rounded-[10px] text-[1.75rem] font-bold cursor-pointer 
    ${die.isHeld ? "bg-selected" : "bg-white"}`}
      onClick={() => handleClick(die.id)}
    >
      {die.value}
    </button>
  );
};

export default Die;
