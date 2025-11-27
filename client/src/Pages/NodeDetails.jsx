// src/pages/NodeDetails.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getNodeById } from "../services/api";
import { dummyEdges } from "../data/dummy";

const NodeDetails = () => {
  const { id } = useParams();
  const [node, setNode] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getNodeById(id);
        setNode(res.data);
      } catch (e) {
        setNode(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <p className="text-sm">Loading node...</p>;
  if (!node) return <p className="text-sm text-red-400">Node not found.</p>;

  const outgoing = dummyEdges.filter((e) => e.source === id);
  const incoming = dummyEdges.filter((e) => e.target === id);

  return (
    <div className="max-w-2xl">
      <Link
        to="/"
        className="text-xs text-slate-400 hover:text-slate-200 mb-3 inline-block"
      >
        ← Back to Dashboard
      </Link>

      <h2 className="text-xl font-semibold mb-2">
        Node #{node.id}
      </h2>
      <p className="text-sm text-slate-200 mb-4">{node.text}</p>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div className="border border-slate-800 rounded-lg p-3 bg-slate-900/70">
          <h3 className="text-xs font-semibold text-slate-300 mb-2">
            Metadata
          </h3>
          <pre className="text-[11px] text-slate-300 whitespace-pre-wrap">
            {JSON.stringify(node.metadata || {}, null, 2)}
          </pre>
        </div>
        <div className="border border-slate-800 rounded-lg p-3 bg-slate-900/70">
          <h3 className="text-xs font-semibold text-slate-300 mb-2">
            Embedding (dummy)
          </h3>
          <p className="text-[11px] text-slate-400">
            Length: {node.embedding?.length ?? 0}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            In the real system, this would store a high-dimensional vector for
            semantic search.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="border border-slate-800 rounded-lg p-3 bg-slate-900/70">
          <h3 className="text-xs font-semibold text-slate-300 mb-2">
            Outgoing Edges
          </h3>
          {outgoing.length === 0 && (
            <p className="text-[11px] text-slate-500">None</p>
          )}
          {outgoing.map((e) => (
            <p key={e.id} className="text-[11px] text-slate-300">
              {e.type} → Node #{e.target} (w={e.weight})
            </p>
          ))}
        </div>
        <div className="border border-slate-800 rounded-lg p-3 bg-slate-900/70">
          <h3 className="text-xs font-semibold text-slate-300 mb-2">
            Incoming Edges
          </h3>
          {incoming.length === 0 && (
            <p className="text-[11px] text-slate-500">None</p>
          )}
          {incoming.map((e) => (
            <p key={e.id} className="text-[11px] text-slate-300">
              Node #{e.source} → {e.type} (w={e.weight})
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NodeDetails;
