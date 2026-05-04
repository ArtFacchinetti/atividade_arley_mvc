import "dotenv/config";
import express, { Request, Response } from "express";
import { routes } from "./routes";
import { JsonView } from "./views/JsonView";

const app = express();

app.use(express.json());

app.use("/api", routes);

app.use((_req: Request, res: Response) => {
  JsonView.notFound(res, "Rota não encontrada.");
});

const port = Number(process.env.PORT) || 3000;

app.listen(port, () => {
  console.log(`Rodando em http://localhost:${port}`);
});
