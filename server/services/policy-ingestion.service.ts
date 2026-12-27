import { Document } from "@langchain/core/documents";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import getVectorSearch from "../ai/vectorStore.js";

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize : 500,
    chunkOverlap : 100
})

export const splitPolicy = async (content : string) => {
    return await splitter.splitText(content)

}

export const ingestPolicy = async (policyId : string, content : string) => {
    const chunks = await splitPolicy(content)
    const documents = chunks.map(
        (chunk,index) => new Document({pageContent : chunk,
            metadata : {
                policyId,
                chunkIndex : index
            }
        })
    )
    const vectorStore = getVectorSearch()
    await vectorStore.addDocuments(documents)
    return {
        totalChunks : chunks.length
    }
}