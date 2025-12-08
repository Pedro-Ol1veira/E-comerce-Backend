import { Request, Response, NextFunction } from "express";
import { registerDTO } from "../modules/user/DTOs/registerDTO";
import { validarCpf, validarEmail, validarTelefone } from "../utils/Regex";


export const userValidator = (req: Request, res: Response, next: NextFunction) => {
    const errors: string[] = [];
    const data: registerDTO = req.body;
    if(!data) {
        res.status(422).json({errors: ["O body da requisição é obrigatório"]});
        return;
    }
    if(!data.cpf) {
        errors.push("O CPF é obrigatório");
    }
    if(!validarCpf(data.cpf)) {
        errors.push("CPF inválido");
    }
    if(!data.email) {
        errors.push("O email é obrigatório");
    }
    if(!validarEmail(data.email)) {
        errors.push("Email invalido");
    }
    if(!data.lastName) {
        errors.push("O sobrenome é obrigatório");
    }
    if(data.lastName.length > 30) {
        errors.push("O sobrenome não pode conter mais que 30 caracteres");
    }
    if(data.lastName.length < 2) {
        errors.push("O sobrenome não pode conter menos que 2 caracteres");
    }
    if(!data.name) {
        errors.push("O nome é obrigatório");
    }
    if(data.name.length > 30) {
        errors.push("O nome não pode conter mais que 30 caracteres");
    }
    if(data.name.length < 2) {
        errors.push("O nome não pode conter menos que 2 caracteres");
    }
    if(!data.password) {
        errors.push("A senha é obrigatória");
    }
    if(!data.phone) {
        errors.push("O telefone é obrigatório");
    }
    if(!validarTelefone(data.phone)) {
        errors.push("Telefone invalido");
    }
    
    if(errors.length > 0) {
        res.status(422).json({errors: errors});
        return;
    }

    next();
    
}