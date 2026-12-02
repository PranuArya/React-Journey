function Counter({ count, onIncrement, onDecrement, onReset }) {
  return (
    <main className="flex-grow flex items-center justify-center px-4">
      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 max-w-sm w-full text-center shadow-xl">
        <p className="text-slate-400 text-sm uppercase tracking-wider font-medium mb-2">
          Current Count
        </p>

        <div
          className={`text-6xl font-extrabold my-6 transition-colors duration-200 ${
            count > 0
              ? "text-emerald-400"
              : count < 0
              ? "text-rose-400"
              : "text-white"
          }`}
        >
          {count}
        </div>

        <div className="flex gap-3 justify-center mt-8">
          <button
            onClick={onDecrement}
            className="flex-1 bg-rose-600 hover:bg-rose-500 active:scale-95 text-white font-semibold py-3 px-4 rounded-xl transition cursor-pointer"
          >
            - Decrease
          </button>

          <button
            onClick={onIncrement}
            className="flex-1 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-semibold py-3 px-4 rounded-xl transition cursor-pointer"
          >
            + Increase
          </button>
        </div>

        <button
          onClick={onReset}
          disabled={count === 0}
          className="mt-4 w-full bg-slate-700 hover:bg-slate-600 disabled:opacity-40 disabled:cursor-not-allowed text-slate-200 text-sm font-medium py-2.5 rounded-xl transition cursor-pointer"
        >
          Reset to 0
        </button>
      </div>
    </main>
  );
}

export default Counter;
