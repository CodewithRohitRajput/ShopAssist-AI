import { retrievalPolicies } from "../../retrieval.js";

export const retrievePolicyNode = async (state : any) => {
    const results = await retrievalPolicies(state.message)
    const policies = await results.map((doc)=>doc.pageContent);

    return {
        retrievalPolicies : policies
    }
}