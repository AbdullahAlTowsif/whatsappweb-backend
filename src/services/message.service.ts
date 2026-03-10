import { getClient } from "./whatsapp.service";
import logger from "../config/logger";
import messageQueue from "../utils/queue";

const sendMessage = async (phone: string, message: string) => {

  return messageQueue.add(async () => {

    const client = getClient();

    const formattedNumber = `${phone}@c.us`;

    logger.info(`Sending message to ${phone}`);

    const result = await client.sendMessage(formattedNumber, message);

    logger.info(`Message sent to ${phone}`);

    return result;

  });

};

export const messageService = {
    sendMessage
}