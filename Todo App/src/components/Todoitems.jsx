import React from "react";
import tick from "../assets/tick.png";
import not_tick from "../assets/not_tick.png";
import delete_icon from "../assets/delete.png";

const Todoitems = ({ text, id, isComplete, deleteTodo, toggle }) => {
  return (
    <div className="flex items-center my-3 gap-2 ">
      <div
        onClick={() => {
          toggle(id);
        }}
        className="flex flex-1 items-center cursor-pointer "
      >
        <img className="w-7" src={isComplete ? tick : not_tick} alt="" />
        <p
          className={`'text-blue-800 ml-4 text-[17px]' ${
            isComplete ? "line-through" : ""
          }`}
        >
          {text}
        </p>
      </div>

      <span>
        <img
          onClick={() => {
            deleteTodo(id);
          }}
          className="w-4 cursor-pointer h-5"
          src={delete_icon}
          alt=""
        />
      </span>
    </div>
  );
};

export default Todoitems;
