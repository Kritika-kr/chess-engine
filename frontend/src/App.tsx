import ChessBoard from "./components/chess/ChessBoard";

function App() {
  return (
    <div
      className="
        min-h-screen
        w-full

        bg-[#111111]

        flex
        items-center
        justify-center

        p-4
      "
    >
      <ChessBoard />
    </div>
  );
}

export default App;