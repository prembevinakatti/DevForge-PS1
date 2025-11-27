// src/services/api.js
import {
  dummyNodes,
  dummyEdges,
  dummyVectorResults,
  dummyGraphResults,
  dummyHybridResults,
} from "../data/dummy";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const getAllNodes = async () => {
  await delay(300);
  return { data: [...dummyNodes] };
};

export const getNodeById = async (id) => {
  await delay(200);
  const node = dummyNodes.find((n) => n.id === id);
  if (!node) throw new Error("Node not found");
  return { data: node };
};

export const createNode = async (data) => {
  await delay(300);
  const newNode = {
    id: String(dummyNodes.length + 1),
    metadata: {},
    embedding: [],
    ...data,
  };
  dummyNodes.push(newNode);
  return { data: newNode };
};

export const createEdge = async (data) => {
  await delay(300);
  const newEdge = {
    id: `e${dummyEdges.length + 1}`,
    ...data,
  };
  dummyEdges.push(newEdge);
  return { data: newEdge };
};

export const getAllEdges = async () => {
  await delay(200);
  return { data: [...dummyEdges] };
};

export const vectorSearch = async () => {
  await delay(400);
  return { data: dummyVectorResults };
};

export const graphSearch = async () => {
  await delay(400);
  return { data: dummyGraphResults };
};

export const hybridSearch = async () => {
  await delay(400);
  return { data: dummyHybridResults };
};
