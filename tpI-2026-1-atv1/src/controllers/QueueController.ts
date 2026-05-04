import { Request, Response } from "express";
import { queue } from "../models/instances";
import { JsonView } from "../views/JsonView";
import { StructureView } from "../views/StructureView";

export class QueueController {
  public add(req: Request, res: Response): void {
    const { item } = req.body;

    if (item === undefined) {
      JsonView.badRequest(res, "Informe o campo 'item' no corpo da requisição.");
      return;
    }

    queue.add(item);
    StructureView.renderCreated(res, "Item adicionado na fila.");
  }

  public remove(_req: Request, res: Response): void {
    const removed = queue.remove();

    if (removed === undefined) {
      JsonView.notFound(res, "A fila está vazia.");
      return;
    }

    StructureView.renderRemoved(res, removed);
  }

  public peek(_req: Request, res: Response): void {
    const front = queue.peek();

    if (front === undefined) {
      JsonView.notFound(res, "A fila está vazia.");
      return;
    }

    StructureView.renderItem(res, "frente", front);
  }

  public getAll(_req: Request, res: Response): void {
    StructureView.renderCollection(res, {
      id: queue.getId(),
      name: queue.name,
      tamanho: queue.getSize(),
      itens: queue.getItems(),
    });
  }

  public clear(_req: Request, res: Response): void {
    queue.clear();
    StructureView.renderCleared(res, "Fila limpa com sucesso.");
  }
}
