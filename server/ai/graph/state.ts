import {Annotation} from "@langchain/langgraph"

export const TicketState = Annotation.Root({
    customerName : Annotation<string>(),
    subject : Annotation<string>(),
    message : Annotation<string>(),
    category : Annotation<string>(),
    retrievedPolicies : Annotation<string>(),
    aiDraft : Annotation<string>(),
    status : Annotation<string>(),
})

export type TicketStateType = typeof TicketState.State