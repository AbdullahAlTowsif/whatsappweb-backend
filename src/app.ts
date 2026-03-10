import express, { Request, Response } from "express";
import rateLimit from "express-rate-limit";
import errorMiddleware from "./middleware/error.middleware";

const app = express();

app.use(express.json());

const limiter = rateLimit({
    windowMs: 60 * 1000,
    max: 50
});

app.use(limiter);

app.use(errorMiddleware);

app.get("/health", (req: Request, res: Response) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date()
    });
});

export default app;