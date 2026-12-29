import type {Request,Response} from "express"
import Ticket from "../models/Ticket.js"
import { generateAIReply } from "../services/ai-reply-service.js";  

export const createTicket = async (req: Request, res: Response) => {
    try{
        const {customerName, customerEmail, subject, message} = req.body;
        if(!customerName || !customerEmail || !subject || !message){
            return res.status(400).json({message : "all fields are rquired"})
        }

        const ticket = await Ticket.create({
            customerName,
            customerEmail,
            subject,
            message
        })

        return res.status(201).json({
            message : "Ticket created successfully",
            ticket
        })
    }catch(err){
        return res.status(500).json({
            message : "Failed to create ticket"
        })
    }
}

export const getAllTickets = async (req: Request, res: Response) => {
    try{
        const tickets = await Ticket.find().sort({createdAt : -1})

        return res.status(200).json({
            count : tickets.length,
            tickets
        })

    }catch(err){
        return res.status(500).json({
            message : "Failed to fetch tickets"
        })
    }
}


export const getTicketById = async (req: Request, res: Response) => {
    try{
        const {id} = req.params;
        const ticket = await Ticket.findById(id)

        if(!ticket){
            return res.status(404).json({
                message : "Ticket not found"
            })
        }
        return res.status(200).json({ticket})
    }catch(err){
        return res.status(500).json({
            message : "Failed to fetch ticket"
        })
    }
}

export const generateTicketReply = async (req: Request, res: Response) => {
 const {id} = req.params;
 const ticket = await Ticket.findById(id)
 if(!ticket) {
    return res.status(404).json({
        message : "Ticket not found"
    })
 }
 const aiDraft = await generateAIReply({
    customerName : ticket.customerName,
    subject : ticket.subject,
    message : ticket.message
 });

 ticket.aiDraft = String(aiDraft)
 ticket.status = "DRAFT_READY"

 await ticket.save()

 return res.status(200).json({
    aiDraft : ticket.aiDraft,
    ticket
 })

}