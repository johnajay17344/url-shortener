import type { Request, Response } from "express";
import { UrlService } from "../services/url.service.js";


export async function createShortUrl(req: Request, res: Response) {
  try {
   const{originalUrl}=req.body
   if(!originalUrl){
   return  res.status(400).json({message:"provide the link"})
   }
   const url = await UrlService.createShortUrl(originalUrl)
   return res.status(201).json(url);
  }catch(error){
    console.log(error)
    return res.status(500).json({error:"something went wrong"})
  }
}
export async function redirectUrl(
  req: Request,
  res: Response
) {
  try {
    const url = await UrlService.getUrl(req.params.code as string);
    if (!url) {
      return res.status(404).json({
        message: "Short code not found",
      });
    }

    return res.redirect(url.originalUrl);

  } catch (error) {
    return res.status(500).json({
      error: "Something went wrong",
    });
  }
}