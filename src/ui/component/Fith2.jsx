import { useState } from "react";

function Fifth() {
  return (
    <div className="min-h-screen bg-sky-100 flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-4xl font-bold text-sky-950">Contact Me 📩</h1>

      <p className="mt-4 text-sky-800">Thanks for visiting my website!</p>

      <a
        href="mailto:your-email@example.com"
        className="mt-8 rounded-full bg-sky-500 px-8 py-3 text-white font-bold hover:bg-sky-600 transition"
      >
        Email Me →
      </a>
    </div>
  );
}

export default Fifth;
