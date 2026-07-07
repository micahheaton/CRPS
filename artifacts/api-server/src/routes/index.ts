import { Router, type IRouter } from "express";
import healthRouter from "./health";
import signupsRouter from "./signups";
import whispersRouter from "./whispers";
import contributionsRouter from "./contributions";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(signupsRouter);
router.use(whispersRouter);
router.use(contributionsRouter);
router.use(adminRouter);

export default router;
