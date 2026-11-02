import React from "react";

function Header2() {
  return (
    <>
      <div className="px-5 py-2 bg-sky-300 flex justify-between">
        <div className="text-xl">☁️</div>

        <div className="flex gap-5">
          <div className="text-xl">⭐</div>

          <div className="text-xl">🐧</div>
        </div>
      </div>

      <div className="relative">
        <div className="z-10 relative bg-sky-400 h-32 flex items-center justify-between px-10 rounded-3xl shadow-lg border-4 border-sky-200">
          <div className="text-white text-4xl font-bold">
            Jack 👑
            <p className="text-sm font-semibold">Dream • Code • Play</p>
          </div>

          <div className="flex items-center gap-8 text-white text-lg font-bold">
            <div className="cursor-pointer hover:text-blue-900">🏠 Home</div>

            <div className="cursor-pointer hover:text-blue-900">👋 About</div>

            <div className="cursor-pointer hover:text-blue-900">🖼️ Gallery</div>

            <div className="cursor-pointer hover:text-blue-900">💌 Contact</div>

            <div className="cursor-pointer hover:text-blue-900">📰 News</div>
          </div>

          <div className="text-3xl cursor-pointer">🔍</div>
        </div>
      </div>
    </>
  );
}

export default Header2;
