import express, { NextFunction, Request, Response } from "express";
import { addJobToQueue } from "./queue/queue";

const app = express();
const port = 8000;

app.use(express.json());

app.post("/api", async (req: Request, res: Response, next: NextFunction) => {
    const job = await addJobToQueue(req.body);
    // console.log(`Request accepted. Job with ID ${job.id} created`);
    res.json({ jobId: job.id });
    return next();
});

app.listen(port, () => {
    console.log(`Main server started at port: ${8000}`);
});
