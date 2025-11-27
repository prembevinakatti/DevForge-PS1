// src/components/ResultCard.jsx
import { Link } from "react-router-dom";

const ResultCard = ({ result, mode }) => {
  return (
    <div className="border border-slate-800 rounded-lg p-3 mb-3 bg-slate-900/60">
      <div className="flex justify-between items-center mb-1">
        <h3 className="font-semibold text-sm text-slate-100">
          {result.text}
        </h3>
        <span className="text-[11px] text-slate-400">Node #{result.id}</span>
      </div>

      {mode === "vector" && (
        <p className="text-xs text-slate-300 mb-1">
          Cosine similarity:{" "}
          <span className="font-mono">{result.score.toFixed(2)}</span>
        </p>
      )}

      {mode === "graph" && (
        <p className="text-xs text-slate-300 mb-1">
          Graph distance:{" "}
          <span className="font-mono">{result.distance}</span>
        </p>
      )}

      {mode === "hybrid" && (
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            Final score:{" "}
            <span className="font-mono">
              {result.final_score.toFixed(2)}
            </span>
          </p>
          <p>
            Vector:{" "}
            <span className="font-mono">
              {result.vector_score.toFixed(2)}
            </span>{" "}
            • Graph:{" "}
            <span className="font-mono">
              {result.graph_score.toFixed(2)}
            </span>
          </p>
        </div>
      )}

      <div className="mt-2 flex justify-end">
        <Link
          to={`/nodes/${result.id}`}
          className="text-xs text-indigo-300 hover:text-indigo-200"
        >
          View node →
        </Link>
      </div>
    </div>
  );
};

export default ResultCard;
