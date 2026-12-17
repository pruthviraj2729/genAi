import NoteModel, { type NoteInput } from "../models/note.model.js"

export default class NotesDAO {
    create(note: NoteInput) {
        return NoteModel.create(note)
    }

    findAll() {
        return NoteModel.find().sort({ createdAt: -1 })
    }

    findById(id: string) {
        return NoteModel.findById(id)
    }

    updateById(id: string, updates: Partial<NoteInput>) {
        return NoteModel.findByIdAndUpdate(id, updates, {
            new: true,
            runValidators: true
        })
    }

    deleteById(id: string) {
        return NoteModel.findByIdAndDelete(id)
    }
}
