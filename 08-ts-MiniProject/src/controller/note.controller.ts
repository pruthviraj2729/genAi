import { Request, Response} from 'express'
import { Note } from '../types/note.types.js'
import NoteDaoInstence from '../Dao/note.dao.js'

export async function createNoteController(req:Request<{}, {}, Note> , res:Response) {

    const {title, description} = req.body

    const newNote = await NoteDaoInstence.createNote({title, description})
}