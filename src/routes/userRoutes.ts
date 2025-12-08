import { Router } from "express";
import { userController } from "../modules/user/controller/userController";
import { userValidator } from "../middlewares/userValidator";


const router = Router();

router.post("/", userValidator, userController.createUser);

export default router;