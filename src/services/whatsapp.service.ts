import { Client, LocalAuth } from "whatsapp-web.js";
import { getIO } from "../sockets/socket";
import logger from "../config/logger";
import QRCode from "qrcode";

let client: Client;
let isReady = false;

export const initWhatsApp = () => {

    client = new Client({
        authStrategy: new LocalAuth({
            clientId: "whatsapp-session",
        }),

        puppeteer: {
            headless: true,
            args: [
                "--no-sandbox",
                "--disable-setuid-sandbox",
                "--disable-dev-shm-usage"
            ],
        },
    });

    /**
     * QR Code Generation
     */
    client.on("qr", async (qr: string) => {

        logger.info("QR code generated");

        try {
            const qrImage = await QRCode.toDataURL(qr);

            const io = getIO();
            io.emit("qr", qrImage); // send base64 QR image to frontend

        } catch (error) {
            logger.error("QR generation failed");
        }
    });

    /**
     * Authentication Success
     */
    client.on("authenticated", () => {
        logger.info("WhatsApp authenticated successfully");
    });

    /**
     * Client Ready
     */
    client.on("ready", () => {

        logger.info("WhatsApp client is ready");
        isReady = true;

        const io = getIO();
        io.emit("ready");

    });

    /**
     * Authentication Failure
     */
    client.on("auth_failure", (msg) => {
        logger.error(`Authentication failed: ${msg}`);
    });

    /**
     * Disconnection Handling
     */
    client.on("disconnected", (reason) => {

        logger.warn(`WhatsApp disconnected: ${reason}`);

        isReady = false;

        // attempt reconnection
        setTimeout(() => {
            logger.info("Reconnecting WhatsApp client...");
            client.initialize();
        }, 5000);

    });

    client.initialize();
};

/**
 * Get WhatsApp Client
 */
export const getClient = () => {
    if (!client) {
        throw new Error("WhatsApp client not initialized");
    }
    return client;
};

/**
 * Check if client is ready
 */
export const isClientReady = () => isReady;
