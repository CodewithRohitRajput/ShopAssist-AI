import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize : 500,
    chunkOverlap : 100
})

export const splitPolicy = async (content : string) => {
    const chunks = await splitter.splitText(content)

    return chunks;
}