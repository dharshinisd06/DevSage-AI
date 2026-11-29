
import {
  Sparkles,
  Bug,
  ShieldAlert,
  Clock,
  HardDrive,
  Zap,
  Code2
} from "lucide-react";

function ReviewPanel({ review, loading }) {

  if (loading) {
    return (
      <div className="bg-[#0d0d16] border border-white/10 rounded-xl p-8 text-center">
        <Sparkles size={32} className="text-blue-400 mx-auto mb-4 animate-pulse" />

        <h3 className="text-white font-semibold">
          Analyzing your code...
        </h3>

        <p className="text-sm text-gray-500 mt-2">
          DevSage AI is identifying bugs and optimization opportunities.
        </p>
      </div>
    );
  }

  if (!review) {
    return (
      <div className="bg-[#0d0d16] border border-white/10 rounded-xl p-10 text-center">
        <Sparkles size={32} className="text-blue-400 mx-auto mb-4" />

        <h3 className="text-white font-semibold">
          Ready to review your code?
        </h3>

        <p className="text-sm text-gray-500 mt-2">
          Submit your code to receive AI-powered insights.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">

      {/* Summary */}
      <div className="bg-[#0d0d16] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={19} className="text-blue-400" />
          <h3 className="font-semibold text-white">Review Summary</h3>
        </div>

        <p className="text-sm text-gray-400 leading-6">
          {review.summary}
        </p>
      </div>

      {/* Bugs */}
      <div className="bg-[#0d0d16] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Bug size={19} className="text-red-400" />
          <h3 className="font-semibold text-white">Bugs Detected</h3>
        </div>

        {review.bugs?.length ? (
          review.bugs.map((bug, index) => (
            <p key={index} className="text-sm text-gray-400 mb-2">
              • {bug}
            </p>
          ))
        ) : (
          <p className="text-sm text-green-400">
            No bugs identified.
          </p>
        )}
      </div>

      {/* Quality Issues */}
      <div className="bg-[#0d0d16] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <ShieldAlert size={19} className="text-yellow-400" />
          <h3 className="font-semibold text-white">Quality Issues</h3>
        </div>

        {review.qualityIssues?.length ? (
          review.qualityIssues.map((issue, index) => (
            <p key={index} className="text-sm text-gray-400 mb-2">
              • {issue}
            </p>
          ))
        ) : (
          <p className="text-sm text-green-400">
            No quality issues identified.
          </p>
        )}
      </div>

      {/* Complexity */}
      <div className="grid grid-cols-2 gap-4">

        <div className="bg-[#0d0d16] border border-white/10 rounded-xl p-5">
          <Clock size={19} className="text-blue-400 mb-3" />
          <p className="text-xs text-gray-500">Time Complexity</p>
          <p className="text-lg font-semibold text-white mt-1">
            {review.timeComplexity}
          </p>
        </div>

        <div className="bg-[#0d0d16] border border-white/10 rounded-xl p-5">
          <HardDrive size={19} className="text-violet-400 mb-3" />
          <p className="text-xs text-gray-500">Space Complexity</p>
          <p className="text-lg font-semibold text-white mt-1">
            {review.spaceComplexity}
          </p>
        </div>

      </div>

      {/* Optimizations */}
      <div className="bg-[#0d0d16] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Zap size={19} className="text-yellow-400" />
          <h3 className="font-semibold text-white">Optimization Suggestions</h3>
        </div>

        {review.optimizations?.length ? (
          review.optimizations.map((item, index) => (
            <p key={index} className="text-sm text-gray-400 mb-2">
              • {item}
            </p>
          ))
        ) : (
          <p className="text-sm text-gray-400">
            No optimization suggestions.
          </p>
        )}
      </div>

      {/* Improved Code */}
      <div className="bg-[#0d0d16] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Code2 size={19} className="text-green-400" />
          <h3 className="font-semibold text-white">Improved Code</h3>
        </div>

        <pre className="bg-[#080810] p-4 rounded-lg overflow-x-auto text-sm text-green-300 whitespace-pre-wrap">
          <code>{review.improvedCode}</code>
        </pre>
      </div>

    </div>
  );
}

export default ReviewPanel;
