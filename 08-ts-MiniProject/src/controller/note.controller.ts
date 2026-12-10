import { Request, Response} from 'express'
import { Note } from '../types/note.types.js'
import NoteDaoInstence from '../Dao/note.dao.js'
import sendResponse from '../utils/response.utils.js'

export async function createNoteController(req:Request<{}, {}, Note> , res:Response) {

    const {title, description} = req.body

    const newNote = await NoteDaoInstence.createNote({title, description})
    sendResponse(res, 201, "Note created Successfully", newNote)

    return
}

export async function getNoteController(req:Request<{id:string}, {}, {}>, res: Response){
    const {id} = req.params

    const note = await NoteDaoInstence.getNoteById(id);

    if(!note){
        sendResponse(res, 404, "Note not found", null)
        return
    }

    sendResponse(res, 200, "NOte retrived successfully", note)
}