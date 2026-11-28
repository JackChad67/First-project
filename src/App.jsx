import React, { useState } from "react";
function App() {
  const [button, setButton] = useState(false);
  return (
    <>
      <div className={`fixed gap-5 inset-0 bg-black/50 z-10 flex justify-center backdrop-blur-lg items-center flex-col text-5xl text-white font-extrabold size-full duration-300 ${!button && "scale-0 -translate-x-full" }`}>
        <button type="button">ကိုမေကိုလိုး</button>
        <button type="button" aria-label="Menu option 1">မအေလိုး</button>
        <button type="button" aria-label="Menu option 2">ဖေလိုးမသား</button>
        <button type="button" aria-label="Menu option 3">ခွေးမသား</button>
      </div>
        <button onClick={()=>setButton(!button)} className="rotate-90 cursor-pointer active:scale-90 duration-300 fixed size-10 z-99 border-2 pb-1 bg-white top-5 right-5 rounded-lg ">
              |||
        </button>
      <div className=" bg-linear-to-tl from-blue-500 to-blue-100 h-screen flex justify-center items-center">
        <div className="text-5xl text-blue-800 font-semibold uppercase">Hello! click the button!</div>

      </div>
      <div className=" bg-linear-to-tl from-yellow-500 to-yellow-100 h-screen flex justify-center items-center">
        <div className="text-5xl text-yellow-800 font-semibold uppercase">Hello! click the button!</div>

      </div>
    </>
  );
}

export default App;
