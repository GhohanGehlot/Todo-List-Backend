import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";

const app = express();
dotenv.config();
connectDb();

const PORT = process.env.PORT;



app.get('/' , (req , res) => {
    res.send("This is backend of Todo list");
})


app.listen( PORT || 3000 , () => {
    console.log("Server is running at port" , PORT  );
} )