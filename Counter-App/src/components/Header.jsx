function Header() {
  return (
    <header className="bg-slate-500 border-b border-slate-700 py-4 px-6 shadow-md">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold text-sky-400 tracking-wide">
          React-Journey
        </h1>
        <span className="text-xl font-semibold bg-sky-500/10 text-sky-300 border-sky-500/30 px-3 py-1 rounded-full">
          Counter-App
        </span>
      </div>
    </header>
  );
}

export default Header;
