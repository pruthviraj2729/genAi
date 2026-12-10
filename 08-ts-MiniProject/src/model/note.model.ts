import mongoose from "mongoose";

export const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true

    },
    description: {
        type: String,
        required: true
    }
})

const noteModel = (mongoose.model("noteModel", noteSchema))

export default noteModel