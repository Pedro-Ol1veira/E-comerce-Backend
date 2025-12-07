import { registerDTO } from "../DTOs/registerDTO";
import { registerOutput } from "../DTOs/registerOutput";

export interface IUserService {
    createUser(data: registerDTO): Promise<registerOutput>;
}