import {Request, Response} from "express";
import * as urlService from "../services/urlService";

export const shortenUrl = async (req: Request, res: Response) => {
  const { originalUrl } = req.body;
  if (!originalUrl) {
    return res.status(400).json({ error: "originalUrl is required" });
  }

  try {
    const shortCode = await urlService.createShortUrl(originalUrl);
    const shortUrl = `${req.protocol}://${req.get("host")}/${shortCode}`;
    res.status(201).json({ shortUrl });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
}

export const redirectToUrl = async (req: Request, res: Response) => {
  const { shortCode} = req.params;
  try {
    const originalUrl = await urlService.getOriginalUrl(shortCode);
    if (originalUrl) {
      return res.redirect(301, originalUrl);
    } else {
      return res.status(404).json({ error: "URL not found" });
    }
    }catch (error) {
      console.error(error);
      res.status(500).json({ error: "Internal server error" });
    }
  } 
