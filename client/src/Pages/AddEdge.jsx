// src/pages/AddEdge.jsx
import { useEffect, useState } from "react";
import { getAllNodes, createEdge } from "../services/api";

const AddEdge = () => {
  const [nodes, setNodes] = useState([]);
  const [source, setSource] = useState("");
  const [target, setTarget] = useState("");
  const [type, setType] = useState("");
  const [weight, setWeight] = useState(0.5);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      const res = await getAllNodes();
      setNodes(res.data);
    };
    load();
  }, []);

  const handleCreate = async () => {
    if (!source || !target) {
      alert("Select source and target nodes");
      return;
    }
    try {
      setLoading(true);
      await createEdge({ source, target, type, weight: Number(weight) });
      alert("Edge created (dummy)!");
      setType("");
      setWeight(0.5);
    } catch (e) {
      alert("Error creating edge");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl">
      <h2 className="text-xl font-semibold mb-1">Add Edge</h2>
      <p className="text-xs text-slate-400 mb-4">
        Connect two nodes with a typed relationship and weight.
      </p>

      <label className="block mb-2 text-xs text-slate-300">
        Source Node
      </label>
      <select
        className="w-full border border-slate-800 bg-slate-900 rounded-lg p-2 text-sm mb-4"
        value={source}
        onChange={(e) => setSource(e.target.value)}
      >
        <option value="">Select source...</option>
        {nodes.map((n) => (
          <option key={n.id} value={n.id}>
            #{n.id} - {n.text.slice(0, 40)}
          </option>
        ))}
      </select>

      <label className="block mb-2 text-xs text-slate-300">
        Target Node
      </label>
      <select
        className="w-full border border-slate-800 bg-slate-900 rounded-lg p-2 text-sm mb-4"
        value={target}
        onChange={(e) => setTarget(e.target.value)}
      >
        <option value="">Select target...</option>
        {nodes.map((n) => (
          <option key={n.id} value={n.id}>
            #{n.id} - {n.text.slice(0, 40)}
          </option>
        ))}
      </select>

      <label className="block mb-2 text-xs text-slate-300">
        Relationship Type
      </label>
      <input
        className="w-full border border-slate-800 bg-slate-900 rounded-lg p-2 text-sm mb-4"
        value={type}
        onChange={(e) => setType(e.target.value)}
        placeholder="e.g., related, extends, explains"
      />

      <label className="block mb-2 text-xs text-slate-300">
        Weight ({weight})
      </label>
      <input
        type="range"
        min="0"
        max="1"
        step="0.1"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        className="w-full mb-4"
      />

      <button
        onClick={handleCreate}
        disabled={loading}
        className="bg-teal-600 hover:bg-teal-500 disabled:opacity-60 px-4 py-2 rounded-md text-sm"
      >
        {loading ? "Creating..." : "Create Edge"}
      </button>
    </div>
  );
};

export default AddEdge;
