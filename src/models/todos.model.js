import mongoose from "mongoose";

const todosSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
    },
    isCompleted: {
        type: Boolean,
    },
    userId : {
         type: String,
        required: true,
    },



},  {timestamps : true} )

export const Todos = mongoose.model("Todos" , todosSchema);