import AddNewBook from "../controller/book/AddNewBook.ts";
import middleware from "../middleware/middleware.ts";
import express from "express";

const AddNewBookRouter = express.Router();

AddNewBookRouter.post("/add/book", middleware, AddNewBook);

export default AddNewBookRouter;