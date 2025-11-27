// src/App.jsx
import GraphView from "@/components/GraphView";
import Layout from "@/components/Layout";
import AddEdge from "@/Pages/AddEdge";
import AddNode from "@/Pages/AddNode";
import Dashboard from "@/Pages/Dashboard";
import NodeDetails from "@/Pages/NodeDetails";
import Search from "@/Pages/Search";
import { Routes, Route } from "react-router-dom";


const AppRoutes = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/nodes/new" element={<AddNode />} />
        <Route path="/edges/new" element={<AddEdge />} />
        <Route path="/search" element={<Search />} />
        <Route path="/nodes/:id" element={<NodeDetails />} />
        <Route path="/graph" element={<GraphView />} />
      </Routes>
    </Layout>
  );
};

export default AppRoutes;
