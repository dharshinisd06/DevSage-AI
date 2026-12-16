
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
    <div className="min-h-screen flex bg-[#09090f] text-white">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        <Header />

        <div className="w-full max-w-[1800px] mx-auto px-5 sm:px-7 xl:px-10 py-8">

          {/* Page Introduction */}
          <div className="mb-9">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Welcome to DevSage AI
            </h1>

            <p className="text-gray-400 mt-2 text-sm sm:text-base">
              Your intelligent coding companion. Analyze and improve your code.
            </p>
          </div>

          {/* Editor and Review Layout */}
          <div className="grid grid-cols-1 2xl:grid-cols-2 gap-8 2xl:gap-9 items-start">

            {/* Left Section */}
            <section className="min-w-0 space-y-6">

              <CodeEditor
                code={code}
                setCode={setCode}
                language={language}
                setLanguage={setLanguage}
              />

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">

                <button
                  onClick={handleReview}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-lg shadow-blue-600/10 transition-all duration-200"
                >
                  <Sparkles size={18} />
                  {loading ? "Analyzing..." : "Analyze Code"}
                </button>

                <button
                  onClick={handleReset}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-gray-300 border border-white/10 transition-all duration-200 text-sm"
                >
                  <RotateCcw size={17} />
                  Reset
                </button>

              </div>

              {/* Error Message */}
              {error && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  {error}
                </div>
              )}

            </section>

            {/* Right Section */}
            <section className="min-w-0">

              <div className="mb-5">
                <h2 className="text-xl font-semibold text-white">
                  AI Code Analysis
                </h2>

                <p className="text-sm text-gray-400 mt-2">
                  Review results and improvement suggestions.
                </p>
              </div>

              <ReviewPanel
                review={review}
                loading={loading}
              />

            </section>

          </div>

        </div>

      </main>

    </div>
  );

}

export default App;
