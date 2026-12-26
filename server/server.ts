import dotenv from "dotenv"
import express from "express"
import cors from "cors"
import connectDB from "./config/db.js"
dotenv.config()

const app = express()
const port = 8000;

app.use(cors())
app.use(express.json())

await connectDB()

app.get("/",(req,res)=>{
    res.send("server is running")
})


app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})