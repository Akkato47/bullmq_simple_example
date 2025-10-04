import { setUpWorker } from "@/workers/worker";
import { Job, Queue } from "bullmq";

export const myQueue = new Queue("learn", {
    connection: {
        host: "localhost",
        port: 6380,
    },
});

const DEFAULT_REMOVE_CONFIG = {
    removeOnComplete: {
        age: 3600,
    },
    removeOnFail: {
        age: 24 * 3600,
    },
};

export async function addJobToQueue<T>(data: T): Promise<Job<T>> {
    return myQueue.add("job", data, DEFAULT_REMOVE_CONFIG);
}
