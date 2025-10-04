import { Job } from "bullmq";

function timeout(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function jobProcessor(job: Job): Promise<"DONE"> {
    await job.log(`Started processing job with id ${job.id}`);
    console.log(`Job with id ${job.id}`, job.data);

    const calculateTimes = job.data.calculate;

    await timeout(calculateTimes * 1000);

    await job.updateProgress(100);
    return "DONE";
}
