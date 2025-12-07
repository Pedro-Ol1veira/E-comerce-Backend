import { registerDTO } from "../DTOs/registerDTO";
import { registerOutput } from "../DTOs/registerOutput";
import { IUserService } from "./IUserService";
import { userRepository } from "../repositories/userRepository";
import { ConflictError } from "../../../errors/ConflictError";

const createUser = async (data: registerDTO): Promise<registerOutput> => {
    const checkCpf = await userRepository.findByCPF(data.cpf);
    if(checkCpf) {
        throw new ConflictError("CPF já cadastrado");    
    }

    const checkEmail = await userRepository.findByEmail(data.email);
    if(checkEmail) {
        throw new ConflictError("E-mail já cadastrado");
    }

    const newUser = userRepository.createUser(data);
    return newUser;
}







export const userService: IUserService = {
    createUser
}