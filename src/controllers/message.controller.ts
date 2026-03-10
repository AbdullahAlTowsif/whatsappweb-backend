import { NextFunction, Request, Response } from "express";
import { messageService } from "../services/message.service";
import { messageSchema } from "../utils/message.validator";

export const sendMessage = async (req: Request, res: Response, next: NextFunction) => {

  try {

    const validated = messageSchema.parse(req.body);

    const result = await messageService.sendMessage(
      validated.phone,
      validated.message
    );

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    next(error);
  }

};