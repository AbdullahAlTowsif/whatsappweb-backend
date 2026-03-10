import express from "express";
import * as messageController from "../controllers/message.controller";

const router = express.Router();

router.post("/send", messageController.sendMessage);

export const messageRoutes =  router;
