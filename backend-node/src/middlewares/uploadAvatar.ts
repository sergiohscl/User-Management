import multer, { type FileFilterCallback } from "multer";
import type { Request } from "express";
import path from "path";
import fs from "fs";
import { env } from "../config/env.js";
import { AppError } from "../shared/errors/AppError.js";

const avatarDir = path.resolve(process.cwd(), env.UPLOAD_DIR, "avatars");

fs.mkdirSync(avatarDir, { recursive: true });

export const uploadAvatar = multer({
  storage: multer.diskStorage({
    destination: (
      _req: Request,
      _file: Express.Multer.File,
      cb
    ) => {
      cb(null, avatarDir);
    },

    filename: (
      _req: Request,
      file: Express.Multer.File,
      cb
    ) => {
      const ext = path.extname(file.originalname);
      const uniqueName = `${Date.now()}-${Math.random()
        .toString(16)
        .slice(2)}${ext}`;

      cb(null, uniqueName);
    },
  }),

  limits: {
    fileSize: 5 * 1024 * 1024,
  },

  fileFilter: (
    _req: Request,
    file: Express.Multer.File,
    cb: FileFilterCallback
  ) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new AppError("Apenas imagens são permitidas.", 400));
    }

    cb(null, true);
  },
});
