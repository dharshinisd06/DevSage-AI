
import { Bell, ChevronDown, Code2 } from "lucide-react";

function Header() {
  return (
    <header className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-[#0d0d16]">

      {/* Left section */}
      <div className="flex-1 text-center">
        <h2 className="text-xl font-semibold text-white">
        Code Review Dashboard
        </h2>
       <p className="text-sm text-gray-500 mt-1">
         Analyze, understand and improve your code.
       </p>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-5">

        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10">
          <Code2 size={17} className="text-blue-400" />

          <span className="text-sm text-gray-300">
            DevSage Workspace
          </span>

          <ChevronDown size={15} className="text-gray-500" />
        </div>

        <button className="text-gray-400 hover:text-white">
          <Bell size={20} />
        </button>

        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center font-semibold text-sm">
          D
        </div>

      </div>

    </header>
  );
}

export default Header;
