import { describe } from "node:test";
import { NextFunction, Request, Response } from "express";
import { userValidator } from "../middlewares/userValidator";

let reqMock: Partial<Request> = {
    body: {}
}

let resMock: Partial<Response> = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn().mockReturnThis()
}

let nextMock = jest.fn() as NextFunction;

describe("user validations", () => {

    beforeEach(() => {
        (nextMock as jest.Mock).mockClear();
        (resMock.status as jest.Mock).mockClear();
        (resMock.json as jest.Mock).mockClear();

        reqMock = {
            body: {
                name: "Padrão",
                email: "padrao@email.com"
            }
        } as Request;
    });

    it("Should pass all validations", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "pedro@gmail.com",
            cpf: "574.238.080-16",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(nextMock).toHaveBeenCalledTimes(1);
        expect(res.json).not.toHaveBeenCalled();
    });
    // NAME
    it("Should fail empty name", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "",
            lastName: "Oliveira",
            email: "pedro3@email.com",
            cpf: "574.238.080-16",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "O nome é obrigatório",
                "O nome não pode conter menos que 2 caracteres"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });

    it("Should fail name lenght less than 2", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "a",
            lastName: "Oliveira",
            email: "pedro3@email.com",
            cpf: "574.238.080-16",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "O nome não pode conter menos que 2 caracteres"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });

    it("Should fail name lenght more than 30", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
            lastName: "Oliveira",
            email: "pedro3@email.com",
            cpf: "574.238.080-16",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "O nome não pode conter mais que 30 caracteres"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });
    // LASTNAME
    it("Should fail empty lastName", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "",
            email: "pedro3@email.com",
            cpf: "574.238.080-16",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "O sobrenome é obrigatório",
                "O sobrenome não pode conter menos que 2 caracteres"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });

    it("Should fail lastName length less than 2", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "a",
            email: "pedro3@email.com",
            cpf: "574.238.080-16",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "O sobrenome não pode conter menos que 2 caracteres"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });

    it("Should fail lastName length more than 30", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
            email: "pedro3@email.com",
            cpf: "574.238.080-16",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "O sobrenome não pode conter mais que 30 caracteres"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });
    // EMAIL
    it("Should fail empty email", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "",
            cpf: "574.238.080-16",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "O email é obrigatório",
                "Email invalido"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });

    it("Should fail invalid email", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "pedro@",
            cpf: "574.238.080-16",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "Email invalido"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });
    it("Should fail invalid email", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "pedro",
            cpf: "574.238.080-16",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "Email invalido"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });

    it("Should fail invalid email", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "pedro.com",
            cpf: "574.238.080-16",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "Email invalido"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });
    
    it("Should fail invalid email", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "pedro@asc.",
            cpf: "574.238.080-16",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "Email invalido"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });
    // CPF
    it("Should fail empty CPF", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "pedro@gmail.com",
            cpf: "",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "O CPF é obrigatório",
                "CPF inválido"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });

    it("Should fail invalid CPF", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "pedro@gmail.com",
            cpf: "12345678912",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "CPF inválido"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });

    it("Should fail invalid CPF", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "pedro@gmail.com",
            cpf: "12345",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "CPF inválido"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });

    it("Should fail invalid CPF", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "pedro@gmail.com",
            cpf: "1234512678912",
            phone: "99999999999",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "CPF inválido"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });
    // PHONE
    it("Should fail empty phone", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "pedro@gmail.com",
            cpf: "574.238.080-16",
            phone: "",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "O telefone é obrigatório",
                "Telefone invalido"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });

    it("Should fail invalid phone", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "pedro@gmail.com",
            cpf: "574.238.080-16",
            phone: "7521",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "Telefone invalido"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });

    it("Should fail invalid phone", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "pedro@gmail.com",
            cpf: "574.238.080-16",
            phone: "13324859402",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "Telefone invalido"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });

    it("Should fail invalid phone", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "pedro@gmail.com",
            cpf: "574.238.080-16",
            phone: "7591234542345",
            password: "teste123"
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "Telefone invalido"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });
    // PASSWORD
    it("Should fail invalid phone", async () => {
        const req = reqMock as Request;
        req.body = {
            name: "Pedro",
            lastName: "Oliveira",
            email: "pedro@gmail.com",
            cpf: "574.238.080-16",
            phone: "99999999999",
            password: ""
        }
        const res = resMock as Response;

        userValidator(req, res, nextMock);
        expect(res.status).toHaveBeenCalledWith(422);
        expect(res.json).toHaveBeenCalledWith({
            errors: [
                "A senha é obrigatória"
            ]
        });
        expect(nextMock).not.toHaveBeenCalled();
    });
});

