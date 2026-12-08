import dotenv from "dotenv";
import redisConnect from "./RedisClient.ts";
import express from "express";
import type { Express } from "express";
import cors from "cors";
import SignUpRouter from "../route/SignUpRoute.ts";
import LogInRouter from "../route/LogInRoute.ts";
import NewAccessTokenRouter from "../route/NewAccessTokenRoute.ts";
import Connect from "../model/connect.ts";
import AddNewBookRouter from "../route/AddNewBookRoute.ts";


dotenv.config();
await Connect();
await redisConnect();
const PORT: number = 3500;
const App: Express = express();
App.use(cors(
    {
        credentials: true,
        origin: "http://localhost:5173"
    },
));
App.use(express.json());

App.use('/', SignUpRouter);
App.use('/', LogInRouter);
App.use('/', NewAccessTokenRouter);
App.use('/', AddNewBookRouter);

App.listen(PORT, () => { console.log(`listening on PORT ${PORT}`) });

// npx tsx server.ts