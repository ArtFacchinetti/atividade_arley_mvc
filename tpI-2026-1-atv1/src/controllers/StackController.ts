import { Request, Response } from "express";
import { stack } from "../models/instances";
import { JsonView } from "../views/JsonView";
import { StructureView } from "../views/StructureView";

export class StackController {
  public add(req: Request, res: Response): void {
    const { item } = req.body;

    if (item === undefined) {
      JsonView.badRequest(res, "Informe o campo 'item' no corpo da requisição.");
      return;
    }

    stack.add(item);
    StructureView.renderCreated(res, "Item adicionado na pilha.");
  }

  public remove(_req: Request, res: Response): void {
    const removed = stack.remove();

    if (removed === undefined) {
      JsonView.notFound(res, "A pilha está vazia.");
      return;
    }

    StructureView.renderRemoved(res, removed);
  }

  public peek(_req: Request, res: Response): void {
    const top = stack.peek();

    if (top === undefined) {
      JsonView.notFound(res, "A pilha está vazia.");
      return;
    }

    StructureView.renderItem(res, "topo", top);
  }

  public getAll(_req: Request, res: Response): void {
    StructureView.renderCollection(res, {
      id: stack.getId(),
      name: stack.name,
      tamanho: stack.getSize(),
      itens: stack.getItems(),
    });
  }

  public clear(_req: Request, res: Response): void {
    stack.clear();
    StructureView.renderCleared(res, "Pilha limpa com sucesso.");
  }
}
