import mongoose from "mongoose";

interface IBook {
    bookName: string,
    bookPrice: number,
    totalAvailable: number,
    Genre: number,
    otherInfo: string,
    imageSecureURL: string,
    imagePublicID: string,
};
const BookSchema = new mongoose.Schema({
    bookName: String,
    bookPrice: Number,
    totalAvailable: Number,
    Genre: String,
    otherInfo: String,
    imageSecureURL: String,
    imagePublicID: String,
});


export type { IBook };
export default mongoose.model("Book", BookSchema);