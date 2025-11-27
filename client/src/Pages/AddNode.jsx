// src/pages/AddNode.jsx
import { useState } from "react";
import { createNode } from "../services/api";

const AddNode = () => {
  const [text, setText] = useState("");
  const [metadata, setMetadata] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    try {
      setLoading(true);
      let metaObj = {};
      if (metadata.trim()) {
        try {
          metaObj = JSON.parse(metadata);
        } catch (e) {
          alert("Metadata must be valid JSON");
          setLoading(false);
          return;
        }
      }
      await createNode({ text, metadata: metaObj });
      alert("Node created (dummy)!");
      setText("");
      setMetadata("");
    } catch (e) {
      alert("Error creating node");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl">
      <h2 className="text-xl font-semibold mb-1">Add Node</h2>
      <p className="text-xs text-slate-400 mb-4">
        Create a graph node representing a text chunk with optional metadata.
      </p>

      <label className="block mb-2 text-xs text-slate-300">Text</label>
      <textarea
        className="w-full border border-slate-800 bg-slate-900 rounded-lg p-2 text-sm mb-4"
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g., Deep learning is a subset of machine learning..."
      />

      <label className="block mb-2 text-xs text-slate-300">
        Metadata (JSON)
      </label>
      <textarea
        className="w-full border border-slate-800 bg-slate-900 rounded-lg p-2 text-sm mb-4"
        rows={3}
        value={metadata}
        onChange={(e) => setMetadata(e.target.value)}
        placeholder='e.g., {"category":"tech","year":2024}'
      />

      <button
        onClick={handleCreate}
        disabled={loading}
        className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 px-4 py-2 rounded-md text-sm"
      >
        {loading ? "Creating..." : "Create Node"}
      </button>
    </div>
  );
};

export default AddNode;
