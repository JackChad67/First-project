import React from "react";

function Second() {
  return (
    <>
      <div
        
        className="relative overflow-hidden bg-gradient-to-br from-white via-sky-50 to-sky-200 px-8 py-24"
      >
        {/* Background Decorations */}
        <div className="absolute top-10 left-10 text-5xl">☁️</div>

        <div className="absolute top-20 right-20 text-4xl">⭐</div>

        {/* Title */}
        <div className="relative z-10 mb-16 text-center">
          <span className="rounded-full bg-sky-100 px-6 py-2 font-bold text-sky-600">
            💙 Get to know me
          </span>

          <h1 className="mt-6 text-5xl font-black text-slate-800">
            About <span className="text-sky-500">Me</span>
          </h1>

          <p className="mt-4 text-lg text-slate-500">
            A little story about who I am!
          </p>
        </div>

        {/* Main Content */}
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
          {/* Profile Image */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-[40px] bg-sky-300/50 blur-xl"></div>

            <div className="relative overflow-hidden rounded-[35px] border-8 border-white shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
                alt="Creative workspace"
                className="h-[400px] w-full object-cover transition duration-500 hover:scale-110"
              />
            </div>

            <div className="absolute -bottom-6 -right-5 rounded-2xl bg-white px-6 py-4 shadow-xl">
              <h3 className="font-black text-sky-600">Hello! 👋</h3>
              <p className="text-sm text-slate-500">Nice to meet you!</p>
            </div>
          </div>

          {/* About Text */}
          <div>
            <h2 className="text-4xl font-black leading-tight text-slate-800">
              Hi, I'm Jack!
              <span className="block text-sky-500">Creative Explorer 🚀</span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Welcome to my little corner of the internet! I enjoy learning new
              things, exploring technology, and creating beautiful websites.
            </p>

            <p className="mt-4 text-lg leading-8 text-slate-600">
              I'm passionate about coding, gaming, creativity, and discovering
              new ideas. Every day is a new opportunity to learn something
              amazing!
            </p>

            {/* Interest Cards */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-md transition hover:-translate-y-2">
                <div className="text-3xl">💻</div>
                <h3 className="mt-3 font-bold text-sky-600">Coding</h3>
                <p className="text-sm text-slate-500">Building websites</p>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-md transition hover:-translate-y-2">
                <div className="text-3xl">🎮</div>
                <h3 className="mt-3 font-bold text-sky-600">Gaming</h3>
                <p className="text-sm text-slate-500">Playing games</p>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-md transition hover:-translate-y-2">
                <div className="text-3xl">🐧</div>
                <h3 className="mt-3 font-bold text-sky-600">Penguins</h3>
                <p className="text-sm text-slate-500">Cute little friends</p>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-md transition hover:-translate-y-2">
                <div className="text-3xl">🎨</div>
                <h3 className="mt-3 font-bold text-sky-600">Creativity</h3>
                <p className="text-sm text-slate-500">Making new ideas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Second;
