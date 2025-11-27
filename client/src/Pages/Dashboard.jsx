// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { getAllNodes, getAllEdges } from "../services/api";
import GraphView from "../components/GraphView";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [nodeCount, setNodeCount] = useState(0);
  const [edgeCount, setEdgeCount] = useState(0);

  useEffect(() => {
    const load = async () => {
      const nodesRes = await getAllNodes();
      const edgesRes = await getAllEdges();
      setNodeCount(nodesRes.data.length);
      setEdgeCount(edgesRes.data.length);
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-semibold mb-1">
          Hybrid Vector + Graph Database
        </h1>
        <p className="text-sm text-slate-400">
          Prototype UI to demonstrate node/edge CRUD, vector search, graph
          traversal, and hybrid retrieval with scoring.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        <div className="border border-slate-800 rounded-xl p-4 bg-slate-900/70">
          <p className="text-xs text-slate-400 mb-1">Nodes</p>
          <p className="text-2xl font-semibold text-indigo-300">
            {nodeCount}
          </p>
          <p className="text-xs text-slate-500 mt-2">
            Text chunks stored as graph nodes with metadata and embeddings.
          </p>
        </div>

        <div className="border border-slate-800 rounded-xl p-4 bg-slate-900/70">
          <p className="text-xs text-slate-400 mb-1">Edges</p>
          <p className="text-2xl font-semibold text-teal-300">
            {edgeCount}
          </p>
          <p className="text-xs text-slate-500 mt-2">
            Typed relationships connecting nodes with weights.
          </p>
        </div>

        <div className="border border-slate-800 rounded-xl p-4 bg-slate-900/70 flex flex-col justify-between">
          <div>
            <p className="text-xs text-slate-400 mb-1">Get Started</p>
            <p className="text-sm text-slate-200">
              Ingest nodes, link edges, and run vector / graph / hybrid search.
            </p>
          </div>
          <div className="mt-3 flex gap-2">
            <Link
              to="/nodes/new"
              className="text-xs bg-indigo-600 hover:bg-indigo-500 px-3 py-2 rounded-md"
            >
              Add Node
            </Link>
            <Link
              to="/search"
              className="text-xs border border-slate-700 px-3 py-2 rounded-md hover:border-indigo-500"
            >
              Try Search
            </Link>
          </div>
        </div>
      </section>

      <section>
        <GraphView />
      </section>
    </div>
  );
};

export default Dashboard;
