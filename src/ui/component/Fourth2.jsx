function Fourth2() {
  return (
    <section  className="min-h-screen bg-sky-100 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="text-sky-600 font-semibold">✨ WHAT I'VE CREATED</p>

          <h1 className="mt-3 text-4xl font-bold text-sky-950">
            My Projects 🚀
          </h1>

          <p className="mt-4 text-sky-800">
            Here are some projects from my coding journey!
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-lg transition hover:-translate-y-2">
            <div className="mb-5 flex h-40 items-center justify-center rounded-2xl bg-sky-200 text-6xl">
              💻
            </div>

            <h2 className="text-2xl font-bold text-sky-950">My Website</h2>

            <p className="mt-3 text-gray-600">
              A personal website made with HTML and CSS.
            </p>

            <button className="mt-6 rounded-full bg-sky-500 px-6 py-3 font-semibold text-white transition hover:bg-sky-600">
              View Project →
            </button>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-lg transition hover:-translate-y-2">
            <div className="mb-5 flex h-40 items-center justify-center rounded-2xl bg-blue-200 text-6xl">
              🎮
            </div>

            <h2 className="text-2xl font-bold text-sky-950">Gaming Page</h2>

            <p className="mt-3 text-gray-600">
              A fun page about my favorite games.
            </p>

            <button className="mt-6 rounded-full bg-sky-500 px-6 py-3 font-semibold text-white transition hover:bg-sky-600">
              View Project →
            </button>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-lg transition hover:-translate-y-2">
            <div className="mb-5 flex h-40 items-center justify-center rounded-2xl bg-cyan-200 text-6xl">
              🐧
            </div>

            <h2 className="text-2xl font-bold text-sky-950">Penguin World</h2>

            <p className="mt-3 text-gray-600">A cute website about penguins.</p>

            <button className="mt-6 rounded-full bg-sky-500 px-6 py-3 font-semibold text-white transition hover:bg-sky-600">
              View Project →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Fourth2;
