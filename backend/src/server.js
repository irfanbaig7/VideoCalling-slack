import express from "express";
import { connectDB } from "./lib/db.js";

const app = express()

app.get("/", (req, res) => {
    res.send("Hello world!!")
})


app.listen(process.env.PORT, () => {
    console.log("Server start successfully");
    connectDB()
})

