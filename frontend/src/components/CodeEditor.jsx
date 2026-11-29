
import Editor from "@monaco-editor/react";
import { Code2, FileCode2 } from "lucide-react";

function CodeEditor({ code, setCode, language, setLanguage }) {

  const languageOptions = [
    { label: "Java", value: "java" },
    { label: "Python", value: "python" },
    { label: "JavaScript", value: "javascript" }
  ];

  return (
    <div className="bg-[#0d0d16] border border-white/10 rounded-xl overflow-hidden">

      {/* Editor Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">

        <div className="flex items-center gap-2">
          <FileCode2 size={18} className="text-blue-400" />

          <span className="text-sm font-semibold text-gray-200">
            Source Code
          </span>
        </div>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-[#171725] border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-300 outline-none focus:border-blue-500"
        >
          {languageOptions.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>

      </div>

      {/* Monaco Editor */}
      <div className="py-3">
        <Editor
          height="420px"
          language={language}
          value={code}
          onChange={(value) => setCode(value || "")}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "JetBrains Mono, monospace",
            lineNumbers: "on",
            roundedSelection: true,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            wordWrap: "on",
            padding: { top: 16 }
          }}
        />
      </div>

      {/* Editor Footer */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-white/10">

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Code2 size={14} />
          Monaco Editor
        </div>

        <span className="text-xs text-gray-500">
          {code.length} characters
        </span>

      </div>

    </div>
  );
}

export default CodeEditor;
