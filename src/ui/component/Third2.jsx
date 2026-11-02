import React from "react";

function Third2() {
  return (
    <>
      <div
       
        className="relative overflow-hidden bg-gradient-to-br from-sky-100 via-white to-blue-100 px-8 py-24"
      >
        <div className="absolute top-10 left-10 text-5xl">☁️</div>

        <div className="absolute top-20 right-16 text-4xl">⭐</div>

        <div className="relative z-10 mb-16 text-center">
          <span className="rounded-full bg-sky-200 px-6 py-2 font-bold text-sky-700">
            🚀 What I can do
          </span>

          <h1 className="mt-6 text-5xl font-black text-slate-800">
            My <span className="text-sky-500">Skills</span>
          </h1>

          <p className="mt-4 text-lg text-slate-500">
            Things I'm learning and enjoying!
          </p>
        </div>

        <div className="relative z-10 mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-3xl border border-sky-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl">
            <div className="text-5xl">🌐</div>
            <h2 className="mt-5 text-2xl font-black text-slate-800">HTML</h2>
            <p className="mt-3 text-slate-500">
              Creating website structures and layouts.
            </p>
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-sky-100">
              <div className="h-full w-4/5 rounded-full bg-sky-500 transition-all duration-1000"></div>
            </div>
            <p className="mt-2 text-right text-sm font-bold text-sky-600">
              Learning
            </p>
          </div>

          <div className="rounded-3xl border border-sky-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl">
            <div className="text-5xl">🎨</div>
            <h2 className="mt-5 text-2xl font-black text-slate-800">CSS</h2>
            <p className="mt-3 text-slate-500">
              Designing beautiful and responsive websites.
            </p>
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-sky-100">
              <div className="h-full w-3/5 rounded-full bg-blue-500 transition-all duration-1000"></div>
            </div>
            <p className="mt-2 text-right text-sm font-bold text-sky-600">
              Learning
            </p>
          </div>

          <div className="rounded-3xl border border-sky-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl">
            <div className="text-5xl">⚡</div>
            <h2 className="mt-5 text-2xl font-black text-slate-800">
              JavaScript
            </h2>
            <p className="mt-3 text-slate-500">
              Learning interactive website development.
            </p>
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-sky-100">
              <div className="h-full w-2/5 rounded-full bg-yellow-400 transition-all duration-1000"></div>
            </div>
            <p className="mt-2 text-right text-sm font-bold text-sky-600">
              Learning
            </p>
          </div>

          <div className="rounded-3xl border border-sky-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl">
            <div className="text-5xl">⚛️</div>
            <h2 className="mt-5 text-2xl font-black text-slate-800">React</h2>
            <p className="mt-3 text-slate-500">
              Building modern user interfaces.
            </p>
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-sky-100">
              <div className="h-full w-1/4 rounded-full bg-cyan-500 transition-all duration-1000"></div>
            </div>
            <p className="mt-2 text-right text-sm font-bold text-sky-600">
              Learning
            </p>
          </div>

          <div className="rounded-3xl border border-sky-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl">
            <div className="text-5xl">💨</div>
            <h2 className="mt-5 text-2xl font-black text-slate-800">
              Tailwind CSS
            </h2>
            <p className="mt-3 text-slate-500">
              Styling websites with utility classes.
            </p>
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-sky-100">
              <div className="h-full w-2/5 rounded-full bg-sky-400 transition-all duration-1000"></div>
            </div>
            <p className="mt-2 text-right text-sm font-bold text-sky-600">
              Learning
            </p>
          </div>

          <div className="rounded-3xl border border-sky-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl">
            <div className="text-5xl">💡</div>
            <h2 className="mt-5 text-2xl font-black text-slate-800">
              Creativity
            </h2>
            <p className="mt-3 text-slate-500">
              Exploring new ideas and designs.
            </p>
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-sky-100">
              <div className="h-full w-4/5 rounded-full bg-indigo-400 transition-all duration-1000"></div>
            </div>
            <p className="mt-2 text-right text-sm font-bold text-sky-600">
              Exploring
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Third2;
