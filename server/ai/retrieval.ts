import getVectorSearch from "./vectorStore.js";

export const retrievalPolicies = async (query : string) => {
    const vectorStore = getVectorSearch()

    const results = await vectorStore.similaritySearch(query,4)

    return results
}