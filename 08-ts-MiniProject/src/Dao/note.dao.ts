import noteModel from "../model/note.model.js"
import type NoteModel from "../model/note.model.js"
import type {Note, NoteDocument} from "../types/note.types.js"

class NoteDao {
    private noteModel : typeof NoteModel

    constructor(noteModel: typeof NoteModel){
        this.noteModel = noteModel
    }

    async createNote(note: Note): Promise<NoteDocument>{
        const newNote = await this.noteModel.create(note)
        return newNote
    }

    async getNoteById(id: string): Promise<NoteDocument | null> {
        const note = await this.noteModel.findById(id)
        return note
    }

    async listNote():Promise<NoteDocument[]>{
        const notes = await this.noteModel.find()
        return notes
    }
}

const NoteDaoInstence = new NoteDao(noteModel)

export default NoteDaoInstence