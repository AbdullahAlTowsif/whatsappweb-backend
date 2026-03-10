import PQueue from "p-queue";

const messageQueue = new PQueue({
    concurrency: 1,   // only 1 message processed at a time
    interval: 1000,
    intervalCap: 10
});

export default messageQueue;