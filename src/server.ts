import http from "http";
import app from "./app";
import { initSocket } from "./sockets/socket";
import logger from "./config/logger";
import { initWhatsApp } from "./services/whatsapp.service";

const server = http.createServer(app);

initSocket(server);
initWhatsApp();

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});