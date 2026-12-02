import { useState } from "react";

import Header from "./components/Header";
import Counter from "./components/Counter";
import Footer from "./components/Footer";

function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };
  const handleDecrement = () => {
    setCount((prev) => (prev > 1 ? prev - 1 : 0));
  };
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="bg-slate-500 text-white min-h-screen flex flex-col">
      <Header />
      <Counter
        count={count}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onReset={handleReset}
      />
      <Footer />
    </div>
  );
}

export default App;
