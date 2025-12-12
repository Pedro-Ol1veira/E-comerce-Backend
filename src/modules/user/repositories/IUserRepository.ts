import { findUserOutput } from "../DTOs/findUserOutput";
import { registerDTO } from "../DTOs/registerDTO";
import { registerOutput } from "../DTOs/registerOutput";

export interface IUserRepository {
    createUser(data: registerDTO): Promise<registerOutput>;
    findByEmail(email: string): Promise<findUserOutput | null>;
    findByCPF(cpf: string): Promise<findUserOutput | null>;
    findByPhone(phone: string): Promise<findUserOutput | null>;
}