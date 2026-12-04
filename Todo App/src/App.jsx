import React from "react";
import Todo from "./components/ToDo";
// import Todoitems from './components/Todoitems'

const App = () => {
  return (
    <div className="bg-emerald-300 grid py-4 min-h-screen">
      <Todo />
      {/* <Todoitems/> */}
    </div>
  );
};

export default App;
