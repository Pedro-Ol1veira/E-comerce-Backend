import express, { Request, Response }  from "express";

const app = express();

app.use(express.json());
const port = process.env.PORT;

app.get('/', (req: Request, res: Response) => {
    res.send("OK3");
})

app.listen(port, () => {
    console.log("server rodando" + port);
})