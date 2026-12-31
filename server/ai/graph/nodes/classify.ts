import llm from "../../llm.js";

export const classifyTicket = async (state: any) => {
  const prompt = `
    Classify this customer support message.

Choose exactly one category:
REFUND, RETURN, SHIPPING, GENERAL.

Customer message:
${state.message}

Return only the category.


    `;
    const response = await llm.invoke(prompt)
    return{
        category : String(response.content).trim().toUpperCase()
    }
};
