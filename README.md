# Hybrid Vector + Graph Native Database  
### ⚡ A Minimal Local Database Supporting Semantic + Relational AI Retrieval  
Built using **Node.js, Express, MongoDB & React**  
Designed for **DevForge Hackathon 2025**

---

## 🧠 Overview (as required by the PDF)

Modern AI applications rely on retrieval for grounding, reasoning, and context stitching.  
But:

- **Vector DBs** understand semantic meaning but fail at deep relationships.  
- **Graph DBs** understand relationships but cannot perform semantic similarity.  

This project implements a **minimal but functional Vector + Graph Native Database**, as described in the problem statement PDF, that:

✔ Ingests structured + unstructured text  
✔ Stores data as **graph nodes** enriched with **vector embeddings**  
✔ Supports **vector search**, **graph traversal**, and **hybrid retrieval**  
✔ Exposes a **clean API** (CRUD + search endpoints)  
✔ Runs **fully locally** (no Neo4j, no Pinecone, no Milvus, no Atlas Vector Search)  
✔ Demonstrates how **hybrid retrieval > vector-only / graph-only**

---

# 📌 Problem Statement (from the PDF)

Build a **Vector + Graph Native Database** that:

- Stores nodes with metadata & embeddings  
- Links nodes via typed relationships  
- Supports:
  - Vector Search (cosine similarity)
  - Graph Search (depth-limited traversal)
  - Hybrid Search (merged ranking)
- Offers CRUD APIs for nodes & edges
- Runs locally with simple persistence (MongoDB)
- Demonstrates hybrid retrieval benefits  
  *(must be part of demo as per PDF)*

---

# 📁 Project Structure (PDF-Compliant + Explained for Every File)


---

# 📌 Required Features Checklist (100% from the PDF)

### ✔ Vector Storage  
- Embeddings stored locally (MongoDB)  
- Cosine similarity search  

### ✔ Graph Storage  
- Nodes + edges  
- Relationship types  
- Depth-limited traversal  

### ✔ Hybrid Retrieval  
- Merge vector & graph scores  
- Adjustable weights  

### ✔ API Endpoints  
The PDF requires these, and they are implemented:


---

# ⚙️ Installation

## Backend
```bash
cd backend
npm install
npm run dev
```

## Frontend
```bash
cd frontend
npm install
npm run dev

```
