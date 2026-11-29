
import { useState } from "react";
import axios from "axios";
import { Sparkles, RotateCcw } from "lucide-react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import CodeEditor from "./components/CodeEditor";
import ReviewPanel from "./components/ReviewPanel";

function App() {

  const [language, setLanguage] = useState("java");

  const [code, setCode] = useState(
`public class Main {
    public static void main(String[] args) {
        int a = 10;
        int b = 0;

        System.out.println(a / b);
    }
}`
  );

  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Send code to backend for AI review
  const handleReview = async () => {

    if (!code.trim()) {
      setError("Please enter some code before starting the review.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setReview(null);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/review`,
        {
          language,
          code
        }
      );

      setReview(response.data.data);

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Unable to connect to DevSage AI backend. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // Reset editor and review
  const handleReset = () => {
    setCode("");
    setReview(null);
    setError("");
  };

  return (
    <div className="min-h-screen flex bg-[#09090f]">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        <Header />

        <div className="p-8">

          {/* Page Introduction */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-white">
              Welcome to DevSage AI
            </h1>

            <p className="text-gray-500 mt-2">
              Your intelligent coding companion. Analyze and improve your code.
            </p>
          </div>

          {/* Editor and Review Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

            {/* Left Section */}
            <div className="space-y-5">

              <CodeEditor
                code={code}
                setCode={setCode}
                language={language}
                setLanguage={setLanguage}
              />

              {/* Action Buttons */}
              <div className="flex items-center gap-3">

                <button
                  onClick={handleReview}
                  disabled={loading}
                  className="flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold transition"
                >
                  <Sparkles size={18} />
                  {loading ? "Analyzing..." : "Analyze Code"}
                </button>

                <button
                  onClick={handleReset}
                  disabled={loading}
                  className="flex items-center gap-2 px-5 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 transition"
                >
                  <RotateCcw size={17} />
                  Reset
                </button>

              </div>

              {/* Error Message */}
              {error && (
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  {error}
                </div>
              )}

            </div>

            {/* Right Section */}
            <div>
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-white">
                  AI Code Analysis
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Review results and improvement suggestions.
                </p>
              </div>

              <ReviewPanel
                review={review}
                loading={loading}
              />

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default App;
