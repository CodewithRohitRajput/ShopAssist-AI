import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
    customerName : String,
    customerEmail : String,
    subject : String,
    message : String,
    status : {
        type : String,
        enum : ["NEW", "PROCESSING","DRAFT_READY", "APPROVED", "REJECTED"],
        default : "NEW"
    },
    aiDraft : String
},{timestamps : true})

export default mongoose.model("ticket", ticketSchema)