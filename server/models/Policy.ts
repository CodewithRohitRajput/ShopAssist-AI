import mongoose from "mongoose"

const policySchema = new mongoose.Schema({
    title : String,
    content : String,
    category : {
        type : String,
        enum : ["SHIPPING", "REFUND", "RETURN", "GENERAL"],
        default : "GENERAL"
    }
}, {timestamps : true})

export default mongoose.model("policy", policySchema)