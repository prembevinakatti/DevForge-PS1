// src/components/GraphView.jsx
import ForceGraph2D from "react-force-graph-2d";
import { dummyNodes, dummyEdges } from "../data/dummy";

const GraphView = () => {
  const graphData = {
    nodes: dummyNodes.map((n) => ({ id: n.id, name: n.text })),
    links: dummyEdges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      type: e.type,
      weight: e.weight,
    })),
  };

  return (
    <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-900">
      <div className="px-4 py-3 border-b border-slate-800 flex justify-between items-center">
        <h2 className="font-semibold text-sm text-slate-100">
          Graph Visualization
        </h2>
        <span className="text-[11px] text-slate-400">
          {graphData.nodes.length} nodes • {graphData.links.length} edges
        </span>
      </div>
      <div className="h-[480px]">
        <ForceGraph2D
          graphData={graphData}
          nodeAutoColorBy="id"
          nodeLabel={(node) => node.name}
          linkDirectionalParticles={2}
          linkDirectionalParticleSpeed={0.01}
        />
      </div>
    </div>
  );
};

export default GraphView;
