import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";
import embeddings from "./embeddings.js";
import mongoose from "mongoose";

const getVectorSearch = () => {
    const db = mongoose.connection.db;

    if (!db) {
    throw new Error("MongoDB is not connected");
     }

     const collection = db.collection("policy_vectors")

     return new MongoDBAtlasVectorSearch(embeddings, {
        collection,
        indexName : "policy_vector_index",
        textKey : "text",
        embeddingKey : "embedding"
     })

}


export default getVectorSearch;