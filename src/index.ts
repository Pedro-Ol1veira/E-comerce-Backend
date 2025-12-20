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

app.use("/api/user", userRouter);

app.listen(port, () => {
    console.log("server rodando " + port);
})