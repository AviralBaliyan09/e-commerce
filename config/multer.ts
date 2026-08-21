import multer from "multer";
import path from "path";
import fs from "fs";
import { Request } from "express";


// ==================================================
// UPLOAD DIRECTORY
// ==================================================

const uploadDirectory =
    path.join(
        process.cwd(),
        "public",
        "images"
    );


// ==================================================
// CREATE DIRECTORY
// ==================================================

if (
    !fs.existsSync(
        uploadDirectory
    )
) {

    fs.mkdirSync(
        uploadDirectory,
        {
            recursive: true,
        }
    );

}


// ==================================================
// STORAGE
// ==================================================

const storage =
    multer.diskStorage({

        destination: (
            _req: Request,
            _file: Express.Multer.File,
            cb
        ): void => {

            cb(
                null,
                uploadDirectory
            );

        },


        filename: (
            _req: Request,
            file: Express.Multer.File,
            cb
        ): void => {

            const extension =
                path.extname(
                    file.originalname
                ).toLowerCase();


            const uniqueName =
                `${Date.now()}-${Math.round(
                    Math.random() * 1e9
                )}${extension}`;


            cb(
                null,
                uniqueName
            );

        },

    });


// ==================================================
// FILE FILTER
// ==================================================

const fileFilter = (
    _req: Request,
    file: Express.Multer.File,
    cb: multer.FileFilterCallback
): void => {

    const allowedTypes = [

        "image/jpeg",

        "image/jpg",

        "image/png",

        "image/webp",

    ];


    if (
        allowedTypes.includes(
            file.mimetype
        )
    ) {

        cb(
            null,
            true
        );

        return;

    }


    cb(
        new Error(
            "Only JPG, JPEG, PNG and WEBP images are allowed"
        )
    );

};


// ==================================================
// MULTER
// ==================================================

const upload =
    multer({

        storage,

        limits: {

            fileSize:
                5 * 1024 * 1024,

        },

        fileFilter,

    });


// ==================================================
// EXPORT
// ==================================================

export default upload;