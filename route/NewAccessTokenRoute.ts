import express from "express";
import type { Router } from "express";
import NewAccessTokenProvider from "../controller/user/NewAccessToken.ts";
const NewAccessTokenRouter: Router = express.Router();
NewAccessTokenRouter.post("/user/NewAccessToken", NewAccessTokenProvider);

export default NewAccessTokenRouter;