import { Router } from "express";
import { userController } from "../modules/user/controller/userController";


const router = Router();

router.post("/", userController.createUser);

export default router;