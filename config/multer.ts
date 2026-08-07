import multer from "multer";
import path from "path";
import { Request } from "express";

const storage = multer.diskStorage({

    destination: (
        _req: Request,
        _file: Express.Multer.File,
        cb
    ): void => {
        cb(null, "public/images");
    },
    filename: (
        _req: Request,
        file: Express.Multer.File,
        cb
    ): void => {
        const uniqueName =
            Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage
});

export default upload;