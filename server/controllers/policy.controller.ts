import Policy from "../models/Policy.js";
import type { Request, Response } from "express";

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