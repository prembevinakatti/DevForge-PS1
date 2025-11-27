# Hybrid Vector + Graph Native Database  
### ⚡ A Minimal Local Database Supporting Semantic Search + Graph Reasoning  
Built using **Node.js, Express, MongoDB & React**  
Made for **DevForge Hackathon 2025**

---

## 🧠 Overview

This project implements a **Vector + Graph Native Database** — a system that stores text as:

- **Nodes** (documents with embeddings)
- **Edges** (relationships between nodes)

And supports **three types of search**:

1. **Vector Search** → understands meaning  
2. **Graph Search** → understands relationships  
3. **Hybrid Search** → combines both for best results  

Everything runs **locally**, and all vector/graph logic is custom-built (as required by the problem statement).

---

# 📁 Project Structure (with explanation for EVERY file)

hybrid-vector-graph-db/
│
├── backend/
│ ├── src/
│ │ ├── config/
│ │ │ └── db.js
│ │ │ → Connects backend to MongoDB.
│ │ │
│ │ ├── controllers/
│ │ │ ├── nodeController.js
│ │ │ │ → Handles creating, reading, updating & deleting nodes.
│ │ │ │ Also generates embeddings for each node.
│ │ │ │
│ │ │ ├── edgeController.js
│ │ │ │ → Handles creation and retrieval of relationships (edges).
│ │ │ │
│ │ │ └── searchController.js
│ │ │ → Core logic:
│ │ │ • Vector search (cosine similarity)
│ │ │ • Graph search (BFS depth traversal)
│ │ │ • Hybrid scoring system
│ │ │
│ │ ├── models/
│ │ │ ├── Node.js
│ │ │ │ → Mongoose schema for nodes:
│ │ │ │ { text, embedding, metadata }
│ │ │ │
│ │ │ ├── Edge.js
│ │ │ → Mongoose schema for edges:
│ │ │ { source, target, type, weight }
│ │ │
│ │ ├── routes/
│ │ │ ├── nodeRoutes.js
│ │ │ │ → Endpoints:
│ │ │ │ POST /nodes
│ │ │ │ GET /nodes/:id
│ │ │ │ PUT /nodes/:id
│ │ │ │ DELETE /nodes/:id
│ │ │ │
│ │ │ ├── edgeRoutes.js
│ │ │ │ → Endpoints:
│ │ │ │ POST /edges
│ │ │ │ GET /edges/:id
│ │ │ │
│ │ │ └── searchRoutes.js
│ │ │ → Endpoints:
│ │ │ POST /search/vector
│ │ │ GET /search/graph
│ │ │ POST /search/hybrid
│ │ │
│ │ ├── utils/
│ │ │ ├── embeddings.js
│ │ │ │ → Generates the embedding vector for text.
│ │ │ │ Allowed: local model OR mocked vector.
│ │ │ │
│ │ │ ├── cosineSimilarity.js
│ │ │ │ → Pure JavaScript cosine similarity function.
│ │ │ │
│ │ │ └── graphTraversal.js
│ │ │ → BFS traversal for depth-limited graph search.
│ │ │
│ │ ├── app.js
│ │ │ → Sets up Express app, JSON parser, and loads all routes.
│ │ │
│ │ └── server.js
│ │ → Starts backend server (default port: 5000).
│ │
│ ├── package.json
│ │ → Backend dependencies and scripts.
│ └── README.md (optional for backend)
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ ├── NodeUploader.jsx
│ │ │ │ → UI for adding new nodes (text inputs).
│ │ │ │
│ │ │ ├── QueryBox.jsx
│ │ │ │ → UI for sending vector/graph/hybrid queries.
│ │ │ │
│ │ │ └── GraphView.jsx
│ │ │ → Visualizes graph using D3.js or Vis.js.
│ │ │
│ │ ├── pages/
│ │ │ ├── Home.jsx
│ │ │ │ → Intro + explanation UI.
│ │ │ ├── Search.jsx
│ │ │ → Main page for search + displaying results.
│ │ │
│ │ ├── App.jsx
│ │ │ → Routing & page structure.
│ │ ├── index.js
│ │ → React entry point.
│ │
│ ├── public/
│ ├── package.json
│
├── data/
│ ├── sample.json
│ │ → Example dataset used in demo.
│ ├── backup.json
│ → MongoDB export snapshot for judging.
│
├── .gitignore
├── README.md ← This file
└── LICENSE (optional)


---

# ⚙️ Installation

### **Backend**
```bash
cd backend
npm install
npm run dev


cd frontend
npm install
npm run dev
