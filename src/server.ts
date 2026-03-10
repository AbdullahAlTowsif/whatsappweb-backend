import http from "http";
import app from "./app";
import logger from "./config/logger";
import { initSocket } from "./sockets/socket";

const server = http.createServer(app);

initSocket(server);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
});