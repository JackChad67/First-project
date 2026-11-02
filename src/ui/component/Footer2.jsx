function Footer2() {
  return (
    <footer className="bg-sky-950 px-6 py-8 text-center text-white">
      <h2 className="text-2xl font-bold">Jack 👑</h2>

      <p className="mt-2 text-sky-200">Thanks for visiting my website!</p>

      <div className="mt-5 flex justify-center gap-6">
        <a href="#home" className="hover:text-sky-300">
          Home
        </a>

        <a href="#about" className="hover:text-sky-300">
          About
        </a>

        <a href="#projects" className="hover:text-sky-300">
          Projects
        </a>

        <a href="#contact" className="hover:text-sky-300">
          Contact
        </a>
      </div>

      <p className="mt-6 text-sm text-sky-300">
        © 2026 Jack. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer2;
