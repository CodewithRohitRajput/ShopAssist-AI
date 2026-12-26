
import dotenv from "dotenv";
dotenv.config();

import embeddings from "../ai/embeddings.js";

const testEmbedding = async () => {
  const text = "Customers can request a refund within 30 days.";

  const vector = await embeddings.embedQuery(text);

  console.log("Embedding generated!");
  console.log("Vector length:", vector.length);
  console.log("First 5 values:", vector.slice(0, 5));
};

testEmbedding();
