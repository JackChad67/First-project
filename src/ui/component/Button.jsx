import React from "react";

function Button({text,text2}) {
  return (
    <button className="relative group hover:text-blue-500 hover:bg-white text-white bg-blue-500 duration-500 border-2 cursor-pointer border-blue-500 rounded-3xl w-fit overflow-hidden">
      <div className="py-2 px-5 group-hover:-translate-y-full duration-700 ease-out">
        {text}
      </div>
      <div className="absolute py-2 px-5 top-0 left-0 translate-y-full group-hover:translate-y-0 duration-700 ease-out">
        {text2}
      </div>
    </button>
  );
}

export default Button;
