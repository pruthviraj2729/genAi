import type { Response } from 'express'

export default function sendResponse<T>(res:Response, statusCode:number, message:string, data?:T){
    res.status(statusCode).json({
        message,
        data
    })
}