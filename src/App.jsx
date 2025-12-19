import Die from "./components/Die";

function App() {
  return (
    <main className="bg-white w-100 h-100 rounded-[10px] p-5 flex flex-col justify-center items-center">
      <div className="grid grid-cols-5 grid-rows-2 gap-5">
        <Die value={1} />
        <Die value={5} />
        <Die value={3} />
        <Die value={6} />
        <Die value={2} />
        <Die value={4} />
        <Die value={1} />
        <Die value={1} />
        <Die value={1} />
        <Die value={1} />
      </div>
    </main>
  );
}

export default App;
