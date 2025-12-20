import { Router } from "express";
import { userController } from "../modules/user/controller/userController";
import { userValidator } from "../middlewares/userValidator";


const router = Router();

router.post("/", userValidator, userController.createUser);

export default router;

/**
 * @swagger
 * /user:
 *   post:
 *     summary: Cria um novo usuário
 *     description: Cria um novo usuario para o sistema
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#components/schemas/User'
 *           example:
 *             name: "João"
 *             lastName: "Silva"
 *             email: "JoaoSilva@email.com"
 *             cpf: "999.999.999-99"
 *             phone: "(99) 99999-9999"
 *             password: "SenhaDoJoão"
 *     responses:
 *       201:
 *         description: Usuário cadastrado com sucesso
 *         content:
 *           application/json:
 *             example:
 *               name: "João"
 *               lastName: "Silva"
 *       409:
 *         description: Email, CPF ou Telefone já cadastrado no sistema
 *         content:
 *           application/json:
 *             example:
 *               errors: ["E-mail já cadastrado", "CPF já cadastrado", "Telefone já cadastrado"]     
 *       422:
 *         description: Os dados enviados não são validos (No exemplo consta todos os possiveis erros)
 *         content:
 *           application/json:
 *             example:
 *               errors: ["O CPF é obrigatório", "CPF inválido", "O email é obrigatório", "Email invalido", "O sobrenome é obrigatório", "O sobrenome não pode conter mais que 30 caracteres", "O sobrenome não pode conter menos que 2 caracteres", "O nome é obrigatório", "O nome não pode conter mais que 30 caracteres", "O nome não pode conter menos que 2 caracteres", "A senha é obrigatória", "O telefone é obrigatório", "Telefone invalido"]     
 */