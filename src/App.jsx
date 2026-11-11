import React, { useState } from "react";
import Button from "./ui/component/Button";
import Button2 from "./ui/component/Button2";

function App() {
  const [circle, setCircle] = useState(true);
  return (
    <>
      <header className="flex justify-between px-20 py-7 items-center shadow-2xl border-2 border-blue-500">
        <div className="flex gap-4 text-blue-500">
          <a href="">☰</a>
          <a href="">Home</a>
          <a href="">About</a>
          <a href="">Services</a>
          <a href="">Contact</a>
        </div>
        <div className="flex gap-5">
          <Button text={"Log In"} text2={"Log In"} />
          <Button text={"Sign Up"} text2={"Sign Up"} />
        </div>
      </header>
      <div className="flex flex-col gap-4">
        {circle ? (
          <div className=" bg-green-500 size-40 active:scale-105 duration-300 rounded-full flex justify-center items-center">
            <div onClick={()=>setCircle(false)} className="bg-white size-20 rounded-full"></div>
          </div>
        ) : (
          <div className=" bg-red-500 size-40 active:scale-105 duration-300 rounded-full flex justify-center items-center">
            <div onClick={()=>setCircle(true)} className="bg-white size-20 rounded-full"></div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
