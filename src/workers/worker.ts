import { Job, Worker } from "bullmq";
import jobProcessor from "./job-processor";

let worker: Worker;

export async function setUpWorker() {
    worker = new Worker("learn", jobProcessor, {
        connection: {
            host: "localhost",
            port: 6380,
        },
        autorun: true,
        concurrency: 3,
    });

    worker.on("completed", (job: Job, returnvalue: "DONE") => {
        console.debug(`Completed job with id ${job.id}`, returnvalue);
    });

    worker.on("active", (job: Job<unknown>) => {
        console.debug(`Active job with id ${job.id}`);
    });
    worker.on("error", (failedReason: Error) => {
        console.error(`Job encountered an error`, failedReason);
    });
}
