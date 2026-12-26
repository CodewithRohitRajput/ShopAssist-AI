import { Router } from "express";
import { createTicket, getTicketById, getAllTickets } from "../controllers/ticket.controller.js";

const router = Router()

router.post("/create", createTicket)
router.post("/get/:id", getTicketById)
router.post("/getAll", getAllTickets)

export default router