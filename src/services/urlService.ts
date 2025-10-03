import { prisma } from "../lib/prisma";
import { nanoid } from "nanoid";  

export const createShortUrl = async (originalUrl: string) : Promise<string> => {

  const shortUrl = nanoid(6); // Gera um ID curto com 6 caracteres

  await prisma.url.create({
    data: {
      originalUrl,
      shortUrl: shortUrl,
    },
  });
  return shortUrl;
}

export const getOriginalUrl = async (shortUrl: string) : Promise<string | null> => {
  const url = await prisma.url.findUnique({
    where: { shortUrl },
  });
  return url ? url.originalUrl : null;
}