import { Request, Response } from "express";
import { userService } from "../services/userService";


const createUser = async (req: Request, res: Response) => {
    try {
        const data = req.body;
        const result = await userService.createUser(data);
        
        res.status(201).json(result);
    } catch (error: any) {
        if(!error.status) {
            res.status(500).json({erros: ["Ocoreu o erro no servidor"]});
            return;
        }

        res.status(error.status).json({erros: [error.message]});
    }
}

export const userController = {
    createUser
}