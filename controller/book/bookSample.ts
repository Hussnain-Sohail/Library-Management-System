import type { Request, Response } from "express"
import mongoose from "mongoose";
import type { IBook } from "../../model/BookSchema.ts"
import book from "../../model/BookSchema.ts"

async function giveBookSample(req: Request, res: Response): Promise<void> {
    try {
        const bookSample: IBook[] = await book.aggregate([
            { $sample: { size: 10 } },
        ]);

        res.status(200).json({ message: bookSample });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export default giveBookSample;