import React from "react";

function SecondHero() {
  return (
    <>
      <div className="relative min-h-[650px] overflow-hidden bg-gradient-to-br   from-sky-100 via-blue-100 to-sky-300 px-8 py-20">
        <div className="absolute top-10 left-10 text-6xl opacity-50">☁️</div>

        <div className="absolute top-20 right-20 text-5xl">✨</div>

        <div className="absolute bottom-10 left-1/3 text-5xl">⭐</div>

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-16 md:flex-row">
          <div className="max-w-xl">
            <span className="rounded-full bg-white px-5 py-2 font-bold text-sky-600 shadow-md">
              ✨ Welcome to my portfolio
            </span>

            <h1 className="mt-8 text-5xl font-black leading-tight text-slate-800 md:text-7xl">
              Create Your
              <span className="block text-sky-500">Own World.</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Hello! I'm Jack. I love coding, technology, gaming and creating
              amazing things. Welcome to my little world!
            </p>

            
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#about"
                className="rounded-full bg-sky-500 px-8 py-4 font-bold text-white shadow-xl  duration-300 hover:-translate-y-2 hover:bg-sky-600 active:scale-95"
              >
                Discover Me →
              </a>

              <a
                href="#contact"
                className="rounded-full border-2 border-sky-500 bg-white px-8 py-4 font-bold text-sky-600  duration-300 hover:-translate-y-2 hover:bg-sky-500 hover:text-white active:scale-95"
              >
                Contact Me 💌
              </a>
            </div>

            <div className="mt-10 flex gap-8 text-slate-600">
              <div>
                <h2 className="text-3xl font-black text-sky-600">05+</h2>
                <p className="text-sm font-semibold">Projects</p>
              </div>

              <div>
                <h2 className="text-3xl font-black text-sky-600">100%</h2>
                <p className="text-sm font-semibold">Creativity</p>
              </div>

              <div>
                <h2 className="text-3xl font-black text-sky-600">∞</h2>
                <p className="text-sm font-semibold">Ideas</p>
              </div>
            </div>
          </div>

          <div className="relative w-full max-w-lg">
            <div className="absolute -inset-5 rounded-[40px] bg-sky-400/30 blur-2xl"></div>

            <div className="relative overflow-hidden rounded-[35px] border-8 border-white shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900"
                alt="Coding workspace"
                className="h-[400px] w-full object-cover transition duration-700 hover:scale-110"
              />
            </div>

            <div className="absolute -bottom-8 -left-8 rounded-2xl bg-white p-5 shadow-xl">
              <p className="text-sm font-bold text-slate-500">
                Currently learning
              </p>

              <h3 className="mt-1 text-xl font-black text-sky-600">React ⚛️</h3>
            </div>

            <div className="absolute -right-5 -top-8 rounded-full bg-white p-5 text-4xl shadow-xl">
              🐧
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SecondHero;
