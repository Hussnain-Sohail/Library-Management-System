import express from "express";
import type { Router } from "express";
import LogIn from "../controller/user/LogIn.ts"

const LogInRouter: Router = express.Router();
LogInRouter.post("/user/login", LogIn);

export default LogInRouter;