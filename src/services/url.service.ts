import { generateCode } from "../utils/generateCode.js";
import { Url } from "../models/url.js";

export const UrlService = {
  createShortUrl: async (originalUrl: string) => {
    let code = generateCode();
    let existing = await Url.findOne({ shortCode: code });

    while (existing) {
      code = generateCode();
      existing = await Url.findOne({ shortCode: code });
    }

    return Url.create({
      originalUrl,
      shortCode: code,
    });
  },

  getUrl: async (code: string) => {
    const existing = await Url.findOne({ shortCode: code });
    return existing;
  },
};