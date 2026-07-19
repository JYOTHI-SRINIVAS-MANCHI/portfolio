import { Menu } from "lucide-react";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur-lg border-b border-slate-800 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        <div>
          <h1 className="text-2xl font-bold text-white">
            Jyothi <span className="text-cyan-400">Srinivas</span>
          </h1>
        </div>

        <ul className="hidden md:flex gap-10 text-slate-300 font-medium">
          <li><a href="#home" className="hover:text-cyan-400">Home</a></li>
          <li><a href="#about" className="hover:text-cyan-400">About</a></li>
          <li><a href="#projects" className="hover:text-cyan-400">Projects</a></li>
          <li><a href="#certificates" className="hover:text-cyan-400">Certificates</a></li>
          <li><a href="#contact" className="hover:text-cyan-400">Contact</a></li>
        </ul>

        <button className="bg-cyan-500 hover:bg-cyan-400 text-black px-5 py-2 rounded-lg font-semibold hidden md:block">
          Hire Me
        </button>

        <Menu className="md:hidden text-white cursor-pointer" />
      </div>
    </nav>
  );
}

export default Navbar;