import type {Request,Response} from "express"
import Ticket from "../models/Ticket.js"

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