import type {InferSchemaType, HydratedDocument} from 'mongoose'
import { noteSchema } from '../model/note.model.js'

// type of req.body
export type Note = InferSchemaType<typeof noteSchema>

// to get meathods of mongodb documents
export type NoteDocument = HydratedDocument<Note>
