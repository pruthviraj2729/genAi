import { model, Schema } from "mongoose"

export interface NoteInput {
    title: string
    content: string
}

const noteSchema = new Schema<NoteInput>({
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true }
}, { timestamps: true })

const NoteModel = model("Note", noteSchema)

export default NoteModel
