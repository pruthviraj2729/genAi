import type { RequestHandler } from "express"
import { Types } from "mongoose"
import NotesDAO from "../dao/notes.dao.js"
import type { NoteInput } from "../models/note.model.js"
import sendResponse from "../utils/response.utils.js"

const notesDAO = new NotesDAO()

function isValidNoteId(id: string | string[] | undefined): id is string {
    return typeof id === "string" && Types.ObjectId.isValid(id)
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value)
}

function parseCreateNote(value: unknown): NoteInput | null {
    if (!isRecord(value) ||
        typeof value.title !== "string" ||
        typeof value.content !== "string" ||
        !value.title.trim() ||
        !value.content.trim()) {
        return null
    }

    return {
        title: value.title.trim(),
        content: value.content.trim()
    }
}

function parseNoteUpdates(value: unknown): Partial<NoteInput> | null {
    if (!isRecord(value)) {
        return null
    }

    const updates: Partial<NoteInput> = {}

    if ("title" in value) {
        if (typeof value.title !== "string" || !value.title.trim()) {
            return null
        }
        updates.title = value.title.trim()
    }

    if ("content" in value) {
        if (typeof value.content !== "string" || !value.content.trim()) {
            return null
        }
        updates.content = value.content.trim()
    }

    return Object.keys(updates).length > 0 ? updates : null
}

export const createNote: RequestHandler = async (req, res) => {
    const note = parseCreateNote(req.body)
    if (!note) {
        sendResponse(res, 400, "A non-empty title and content are required")
        return
    }

    const createdNote = await notesDAO.create(note)
    sendResponse(res, 201, "Note created successfully", createdNote)
}

export const getNotes: RequestHandler = async (_req, res) => {
    const notes = await notesDAO.findAll()
    sendResponse(res, 200, "Notes retrieved successfully", notes)
}

export const getNote: RequestHandler = async (req, res) => {
    const { id } = req.params
    if (!isValidNoteId(id)) {
        sendResponse(res, 400, "Invalid note ID")
        return
    }

    const note = await notesDAO.findById(id)
    if (!note) {
        sendResponse(res, 404, "Note not found")
        return
    }

    sendResponse(res, 200, "Note retrieved successfully", note)
}

export const updateNote: RequestHandler = async (req, res) => {
    const { id } = req.params
    if (!isValidNoteId(id)) {
        sendResponse(res, 400, "Invalid note ID")
        return
    }

    const updates = parseNoteUpdates(req.body)
    if (!updates) {
        sendResponse(res, 400, "Provide a non-empty title and/or content")
        return
    }

    const note = await notesDAO.updateById(id, updates)
    if (!note) {
        sendResponse(res, 404, "Note not found")
        return
    }

    sendResponse(res, 200, "Note updated successfully", note)
}

export const deleteNote: RequestHandler = async (req, res) => {
    const { id } = req.params
    if (!isValidNoteId(id)) {
        sendResponse(res, 400, "Invalid note ID")
        return
    }

    const note = await notesDAO.deleteById(id)
    if (!note) {
        sendResponse(res, 404, "Note not found")
        return
    }

    sendResponse(res, 200, "Note deleted successfully", note)
}
