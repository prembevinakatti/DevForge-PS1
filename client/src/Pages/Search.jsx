// src/pages/Search.jsx
import { useState } from "react";
import { vectorSearch, graphSearch, hybridSearch } from "../services/api";
import ResultCard from "../components/ResultCard";

const Search = () => {
  const [activeTab, setActiveTab] = useState("vector");
  const [vectorResults, setVectorResults] = useState([]);
  const [graphResults, setGraphResults] = useState([]);
  const [hybridResults, setHybridResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const runVectorSearch = async () => {
    setLoading(true);
    const res = await vectorSearch();
    setVectorResults(res.data);
    setLoading(false);
  };

  const runGraphSearch = async () => {
    setLoading(true);
    const res = await graphSearch();
    setGraphResults(res.data);
    setLoading(false);
  };

  const runHybridSearch = async () => {
    setLoading(true);
    const res = await hybridSearch();
    setHybridResults(res.data);
    setLoading(false);
  };

  return (
    <div className="max-w-3xl">
      <h2 className="text-xl font-semibold mb-1">Search</h2>
      <p className="text-xs text-slate-400 mb-4">
        Compare vector-only, graph-only, and hybrid retrieval using dummy
        data. Backend can later plug into these flows.
      </p>

      <div className="inline-flex items-center p-1 bg-slate-900 border border-slate-800 rounded-xl mb-4">
        {["vector", "graph", "hybrid"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 text-xs rounded-lg capitalize ${
              activeTab === tab
                ? "bg-slate-800 text-indigo-200"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {tab} search
          </button>
        ))}
      </div>

      {/* Vector tab */}
      {activeTab === "vector" && (
        <div>
          <p className="text-xs text-slate-300 mb-3">
            Vector search ranks nodes purely by semantic similarity (simulated
            cosine scores).
          </p>
          <button
            onClick={runVectorSearch}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 px-4 py-2 rounded-md text-xs mb-4"
          >
            {loading ? "Searching..." : "Run Vector Search"}
          </button>
          <div>
            {vectorResults.map((r) => (
              <ResultCard key={r.id} result={r} mode="vector" />
            ))}
          </div>
        </div>
      )}

      {/* Graph tab */}
      {activeTab === "graph" && (
        <div>
          <p className="text-xs text-slate-300 mb-3">
            Graph search uses adjacency and path distance from a start node
            (simulated here).
          </p>
          <button
            onClick={runGraphSearch}
            disabled={loading}
            className="bg-teal-600 hover:bg-teal-500 disabled:opacity-60 px-4 py-2 rounded-md text-xs mb-4"
          >
            {loading ? "Traversing..." : "Run Graph Traversal"}
          </button>
          <div>
            {graphResults.map((r) => (
              <ResultCard key={r.id} result={r} mode="graph" />
            ))}
          </div>
        </div>
      )}

      {/* Hybrid tab */}
      {activeTab === "hybrid" && (
        <div>
          <p className="text-xs text-slate-300 mb-3">
            Hybrid search combines vector similarity and graph closeness into a
            final score using weighted ranking.
          </p>
          <button
            onClick={runHybridSearch}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-500 disabled:opacity-60 px-4 py-2 rounded-md text-xs mb-4"
          >
            {loading ? "Combining..." : "Run Hybrid Search"}
          </button>
          <div>
            {hybridResults.map((r) => (
              <ResultCard key={r.id} result={r} mode="hybrid" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Search;
