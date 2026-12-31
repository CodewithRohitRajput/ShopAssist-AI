import { Router } from "express";
import { createTicket, getTicketById, getAllTickets,generateTicketReply } from "../controllers/ticket.controller.js";

const router = Router()

router.post("/create", createTicket)
router.get("/get/:id", getTicketById)
router.get("/getAll", getAllTickets)
router.post("/gen-reply/:id", generateTicketReply)

export default router