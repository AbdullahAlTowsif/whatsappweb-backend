import { Request, Response, NextFunction } from "express";
import logger from "../config/logger";

export default function errorMiddleware(
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) {

    logger.error(err.message);

    res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
}