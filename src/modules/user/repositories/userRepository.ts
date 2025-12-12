import prisma from "../../../utils/db/prisma";
import { findUserOutput } from "../DTOs/findUserOutput";
import { registerDTO } from "../DTOs/registerDTO";
import { registerOutput } from "../DTOs/registerOutput";
import { IUserRepository } from "./IUserRepository";


const createUser = async (data: registerDTO): Promise<registerOutput> => {
    const newUser = await prisma.user.create({
        data,
        select: {
            name: true,
            lastName: true
        }
    });
    
    return newUser;
}

const findByEmail = async (email: string): Promise<findUserOutput | null> => {
    const user = await prisma.user.findUnique({
        where: {email},
        select: {
            name: true,
            lastName: true
        }
    });

    return user;
}

const findByCPF = async (cpf: string): Promise<findUserOutput | null> => {
    const user = await prisma.user.findUnique({
        where: {cpf},
        select: {
            name: true,
            lastName: true
        }
    });
    return user;
}

const findByPhone = async (phone: string): Promise<findUserOutput | null> => {
    const user = await prisma.user.findUnique({
        where: {phone},
        select: {
            name: true,
            lastName: true
        }
    });

    return user;
}

export const userRepository: IUserRepository = {
    createUser,
    findByEmail,
    findByCPF,
    findByPhone
}