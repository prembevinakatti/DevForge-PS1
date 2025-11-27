// src/data/dummy.js

export const dummyNodes = [
  {
    id: "1",
    text: "Artificial Intelligence",
    metadata: { category: "Tech", year: 2024 },
    embedding: [0.12, 0.33, 0.55],
  },
  {
    id: "2",
    text: "Machine Learning",
    metadata: { category: "Tech", year: 2022 },
    embedding: [0.22, 0.11, 0.47],
  },
  {
    id: "3",
    text: "Deep Learning",
    metadata: { category: "Tech", year: 2023 },
    embedding: [0.45, 0.29, 0.66],
  },
  {
    id: "4",
    text: "Neural Networks",
    metadata: { category: "Tech", year: 2021 },
    embedding: [0.51, 0.41, 0.73],
  },
];

export const dummyEdges = [
  { id: "e1", source: "1", target: "2", type: "related", weight: 0.8 },
  { id: "e2", source: "2", target: "3", type: "extends", weight: 0.7 },
  { id: "e3", source: "3", target: "4", type: "based_on", weight: 0.9 },
  { id: "e4", source: "1", target: "4", type: "connected_to", weight: 0.6 },
];

// Fake vector search results
export const dummyVectorResults = [
  { id: "3", score: 0.89, text: "Deep Learning" },
  { id: "2", score: 0.76, text: "Machine Learning" },
  { id: "4", score: 0.70, text: "Neural Networks" },
];

// Fake graph search results
export const dummyGraphResults = [
  { id: "2", distance: 1, text: "Machine Learning" },
  { id: "3", distance: 2, text: "Deep Learning" },
  { id: "4", distance: 2, text: "Neural Networks" },
];

// Fake hybrid search results
export const dummyHybridResults = [
  {
    id: "3",
    text: "Deep Learning",
    vector_score: 0.89,
    graph_score: 0.66,
    final_score: 0.82,
  },
  {
    id: "2",
    text: "Machine Learning",
    vector_score: 0.76,
    graph_score: 0.72,
    final_score: 0.74,
  },
  {
    id: "4",
    text: "Neural Networks",
    vector_score: 0.70,
    graph_score: 0.65,
    final_score: 0.69,
  },
];
