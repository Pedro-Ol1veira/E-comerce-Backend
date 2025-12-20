// src/swagger.ts
import swaggerJSDoc from 'swagger-jsdoc';

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'E-comerce-Backend',
    version: '1.0.0', 
    description: 'Documentação da API do backend do E-comerce.',
    contact: {
      name: 'Pedro Oliveira',
      email: 'pedru.oliveira865@gmail.com',
    },
  },
  servers: [
    {
      url: 'http://localhost:3000/api',
      description: 'Servidor de Desenvolvimento',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Insira o token JWT no formato **Bearer {token}**',
      },
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            format: 'uuid',
            description: 'ID único do usuário'
          },
          name: {
            type: 'string',
            description: 'Nome do usuário'
          },
          lastName: {
            type: 'string',
            description: 'Sobrenome do usuário'
          },
          email: {
            type: 'string',
            format: 'email',
            description: 'Email do usuário'
          },
          cpf: {
            type: 'string',
            description: 'CPF du usuário'
          },
          phone: {
            type: 'string',
            description: 'Telefone do usuário'
          },
          password: {
            type: 'string',
            description: 'Senha do usuário'
          }
        }
      }
    }
  },
};

const options = {
  swaggerDefinition,
  apis: [
    './src/routes/*.ts', 
    './src/modules/**/*.routes.ts', 
    './src/modules/**/entities/*.ts' 
  ],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;