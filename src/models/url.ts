import { Schema, model } from "mongoose"
export interface UrlDocument{
    originalUrl: string
    shortCode: string 
}

const urlschema = new Schema<UrlDocument>(
    {
        originalUrl:{
            type:String,
            required:true
        },
        shortCode:{
            type:String,
            required:true,
            unique:true
        }
    }
)






export const Url = model<UrlDocument>("Url", urlschema)