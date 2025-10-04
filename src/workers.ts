import { setUpWorker } from "./workers/worker";

export const init = (async () => {
    await setUpWorker();
})();
