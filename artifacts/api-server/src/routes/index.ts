import { Router, type IRouter } from "express";
import healthRouter from "./health";
import validateTaskRouter from "./validate-task";

const router: IRouter = Router();

router.use(healthRouter);
router.use(validateTaskRouter);

export default router;
