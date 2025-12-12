import { registerDTO } from "../DTOs/registerDTO";
import { registerOutput } from "../DTOs/registerOutput";
import { IUserService } from "./IUserService";
import { userRepository } from "../repositories/userRepository";
import { ConflictError } from "../../../errors/ConflictError";
import { hashSync } from "bcrypt";

const createUser = async (data: registerDTO): Promise<registerOutput> => {
    const checkCpf = await userRepository.findByCPF(data.cpf);
    if(checkCpf) {
        throw new ConflictError("CPF já cadastrado");    
    }

    const checkEmail = await userRepository.findByEmail(data.email);
    if(checkEmail) {
        throw new ConflictError("E-mail já cadastrado");
    }

    const checkPhone = await userRepository.findByPhone(data.phone);
    if(checkPhone) {
        throw new ConflictError("Telefone já cadastrado");
    }

    const hashPassword = hashSync(data.password, 12)
    data.password = hashPassword;
    const newUser = userRepository.createUser(data);
    return newUser;
}







export const userService: IUserService = {
    createUser
}