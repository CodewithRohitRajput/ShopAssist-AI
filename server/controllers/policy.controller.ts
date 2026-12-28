import Policy from "../models/Policy.js";
import { splitPolicy } from "../services/policy-ingestion.service.js";
import type { Request, Response } from "express";
import { retrievalPolicies } from "../ai/retrieval.js";

export const createPolicy = async (req: Request, res: Response) => {
    try{
        const {title, content, category} = req.body;

        if(!title || !content){
            return res.status(400).json({
                message : "Title and content are required"
            })
        }
        const policy = Policy.create({
            title,
            content,
            category
        })
        return res.status(201).json({
            message : "Policy created successfully",
            policy
        })
    }catch(err){
        return res.status(500).json({
            message : "Failed to create policy"
        })
    }
}


export const getAllPolicies = async (req: Request, res: Response) => {
try{
    const policies = await Policy.find().sort({createdAt : -1})

    return res.status(200).json({
        count : policies.length,
        policies
    })
}catch(err){
    return res.status(500).json({
        message : "Failed to get all policies"
    })
}
} 


// export const getPolicyChunks = async(req: Request, res: Response) => {
//     try{
//         const {id} = req.params;

//         const policy = await Policy.findById(id)

//         if(!policy) {
//             return res.status(404).json({
//                 message : "Policy not found"
//             })
//         }

//         const chunks = await splitPolicy(policy.content)

//         return res.status(200).json({
//             message : "Policy split Done",
//             chunks
//         })
//     }catch(err){
//         return res.status(500).json({
//             message : "Failed to split policy"
//         })
//     }
// }

export const searchPolicies = async (req : Request, res : Response) => {
    const query = req.query.query;
    if(typeof query !== "string")  {
        return res.status(400).json({
            message : "query is required"
        })
    }
    const result = await retrievalPolicies(query)
    return res.status(200).json({
        message : "Policies retrieved successfully",
        count : result.length,
        result : result.map((doc) =>( {
            content : doc.pageContent,
            metadata : doc.metadata
        }))
    })
}