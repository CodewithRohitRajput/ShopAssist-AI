import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const llm = new ChatGoogleGenerativeAI({
    model : "google-2.5-flash-lite",
    temperature : 0.2
})

export default llm;