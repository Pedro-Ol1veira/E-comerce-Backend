import express, { Request, Response }  from "express";
import userRouter from "./routes/userRoutes";
import swaggerUI from 'swagger-ui-express';
import swaggerSpec from "./swagger";


const app = express();

app.use(express.json());
const port = process.env.PORT;

app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

app.get('/api/', (req: Request, res: Response) => {
    res.send("OK");
})
app.get('/api-docs', swaggerUI.setup(swaggerSpec, {
    explorer: true,
    customCssUrl: 'https://unpkg.com/swagger-ui-dist/swagger-ui.css',
    customJs: [
      'https://unpkg.com/swagger-ui-dist/swagger-ui-bundle.js',
      'https://unpkg.com/swagger-ui-dist/swagger-ui-standalone-preset.js'
    ]
}));

app.use("/api/user", userRouter);

app.listen(port, () => {
    console.log("server rodando " + port);
})