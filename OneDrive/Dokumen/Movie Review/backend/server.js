import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from'dotenv'
import router from "./routes/routes.js"

dotenv.config()
// middlewares
const app=express()
app.use(cors())
app.use(express.json())

// connect to db
mongoose.connect(process.env.MONGO_URI)
.then(console.log('db connected successfully'))
.catch(err=>console.log('db wrong',err))

app.use('/api/newmovie',router)

// start server
app.listen(5000,()=>console.log('server started at 5000 port'))