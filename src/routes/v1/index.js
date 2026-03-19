import express from "express";

import { info } from "../../controllers/index.js";
import { AuthRequestMiddlewares } from "../../middlewares/index.js";
import userRouter from "./user-routes.js";

const router = express.Router();

router.get("/info", AuthRequestMiddlewares.checkAuth, info);

router.use("/user", userRouter);

export default router;
