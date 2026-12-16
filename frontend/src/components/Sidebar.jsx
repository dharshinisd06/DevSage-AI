
import {
  Code2,
  LayoutDashboard,
  History,
  Settings,
  Sparkles,
  ExternalLink
} from "lucide-react";

function Sidebar() {
  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, active: true },
    { label: "Review History", icon: History, active: false },
    { label: "Settings", icon: Settings, active: false }
  ];

  return (
    <aside className="w-20 md:w-[270px] shrink-0 sticky top-0 h-screen overflow-y-auto bg-[#0d0d16] border-r border-white/10 px-3 md:px-5 py-7 flex flex-col">

      {/* Logo */}
      <div className="flex items-center justify-center md:justify-start gap-3 px-1 mb-12">
        <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
          <Code2 size={24} color="white" />
        </div>

        <div className="hidden md:block min-w-0">
          <h1 className="text-lg font-bold text-white tracking-tight">
            DevSage AI
          </h1>
          <p className="text-xs text-gray-500 mt-1 whitespace-nowrap">
            Understand. Improve. Ship.
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="mb-4 hidden md:block">
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gray-500 px-3">
          Workspace
        </p>
      </div>

      <nav className="flex flex-col gap-3">

        {navItems.map(({ label, icon: Icon, active }) => (
          <button
            key={label}
            title={label}
            className={`w-full flex items-center justify-center md:justify-start gap-3 px-3 md:px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              active
                ? "bg-blue-600/15 text-blue-400 border border-blue-500/20 shadow-sm"
                : "text-gray-400 border border-transparent hover:bg-white/5 hover:text-white"
            }`}
          >
            <Icon size={19} className="shrink-0" />
            <span className="hidden md:inline">{label}</span>
          </button>
        ))}

      </nav>

      {/* Bottom Section */}
      <div className="mt-auto pt-8">

        <div className="hidden md:block p-4 rounded-xl bg-gradient-to-br from-blue-600/15 to-indigo-600/5 border border-blue-500/20 mb-6">

          <div className="w-9 h-9 rounded-lg bg-blue-500/15 flex items-center justify-center mb-3">
            <Sparkles size={19} className="text-blue-400" />
          </div>

          <h3 className="text-sm font-semibold text-white">
            AI Powered Reviews
          </h3>

          <p className="text-xs leading-relaxed text-gray-400 mt-2">
            Write better code with intelligent analysis and suggestions.
          </p>

        </div>

        <button
          title="GitHub"
          className="w-full flex items-center justify-center md:justify-start gap-3 px-3 py-3 rounded-xl text-gray-400 text-sm hover:bg-white/5 hover:text-white transition-colors"
        >
          <ExternalLink size={17} className="shrink-0" />
          <span className="hidden md:inline">GitHub</span>
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
