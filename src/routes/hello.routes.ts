import { Router } from "express";
import { helloWorld } from "../controller/hello.controller";

const router = Router();
router.get("/", helloWorld);

export default router;