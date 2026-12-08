import { Router } from "express";
import express from "express";
import giveBookSample from "../controller/book/bookSample.ts";
import middleware from "../middleware/middleware.ts";

const bookSampleRouter: Router = express.Router();
bookSampleRouter.post("/book/sample", middleware, giveBookSample);

export default giveBookSample;