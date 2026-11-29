
import {
  Code2,
  LayoutDashboard,
  History,
  Settings,
  Sparkles,
  ExternalLink
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[#0d0d16] border-r border-white/10 p-5 flex flex-col">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-12">
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
          <Code2 size={23} color="white" />
        </div>

        <div>
          <h1 className="text-lg font-bold">DevSage AI</h1>
          <p className="text-xs text-gray-500">
            Understand. Improve. Ship.
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-3 mt-8">

        <button className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl bg-blue-600/15 text-blue-400 transition-all">
        <LayoutDashboard size={19} />
          Dashboard
        </button>

        <button className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all">
        <History size={19} />
           Review History
        </button>

        <button className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all">
        <Settings size={19} />
          Settings
        </button>

      </nav>

      {/* Bottom section */}
      <div className="mt-auto">

        <div className="p-4 rounded-xl bg-blue-600/10 border border-blue-500/20 mb-5">
          <Sparkles size={20} className="text-blue-400 mb-2" />

          <h3 className="text-sm font-semibold">
            AI Powered Reviews
          </h3>

          <p className="text-xs text-gray-400 mt-1">
            Write better code with intelligent analysis.
          </p>
        </div>

        <button className="flex items-center gap-3 text-gray-400 text-sm">
            <ExternalLink size={16} />
          GitHub
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
