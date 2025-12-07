import express, { Request, Response }  from "express";
import userRouter from "./routes/userRoutes";
const app = express();

app.use(express.json());
const port = process.env.PORT;

app.get('/', (req: Request, res: Response) => {
    res.send("OK");
})

app.use("/api/user", userRouter);

app.listen(port, () => {
    console.log("server rodando " + port);
})