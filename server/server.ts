import dotenv from "dotenv"
import express from "express"
import cors from "cors"
import connectDB from "./config/db.js"
dotenv.config()

import ticketRouter from "./routes/ticket.routes.js"
import policyRouter from "./routes/policy.routes.js"

const app = express()
const port = 8000;

app.use(cors())
app.use(express.json())

await connectDB()

app.get("/",(req,res)=>{
    res.send("server is running")
})

app.use("/ticket", ticketRouter)
app.use("/policy", policyRouter)

app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})