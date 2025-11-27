import React, { useState } from "react";
import { hybridSearch } from "../services/api";

const HybridSearch = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    const res = await hybridSearch();
    setResults(res.data);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Hybrid Search</h2>

      <input
        className="border p-2 w-full mb-4"
        placeholder="Enter query"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button
        className="bg-purple-600 text-white px-4 py-2 rounded"
        onClick={handleSearch}
      >
        Search
      </button>

      <div className="mt-6">
        {results.map((r) => (
          <div key={r.id} className="border p-3 rounded mb-3">
            <h3 className="font-semibold">{r.text}</h3>
            <p>Final Score: {r.final_score}</p>
            <p>Vector Score: {r.vector_score}</p>
            <p>Graph Score: {r.graph_score}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HybridSearch;
