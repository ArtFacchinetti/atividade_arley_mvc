import { Request, Response } from "express";
import { list } from "../models/instances";
import { JsonView } from "../views/JsonView";
import { StructureView } from "../views/StructureView";

export class ListController {
  public add(req: Request, res: Response): void {
    const { item } = req.body;

    if (item === undefined) {
      JsonView.badRequest(res, "Informe o campo 'item' no corpo da requisição.");
      return;
    }

    list.add(item);
    StructureView.renderCreated(res, "Item adicionado na lista.");
  }

  public remove(_req: Request, res: Response): void {
    const removed = list.remove();

    if (removed === undefined) {
      JsonView.notFound(res, "A lista está vazia.");
      return;
    }

    StructureView.renderRemoved(res, removed);
  }

  public removeAt(req: Request, res: Response): void {
    const index = Number(req.params.index);

    if (Number.isNaN(index)) {
      JsonView.badRequest(res, "O parâmetro index deve ser um número.");
      return;
    }

    const removed = list.removeAt(index);

    if (removed === undefined) {
      JsonView.notFound(res, "Índice inválido para remoção.");
      return;
    }

    StructureView.renderRemoved(res, removed, index);
  }

  public getAt(req: Request, res: Response): void {
    const index = Number(req.params.index);

    if (Number.isNaN(index)) {
      JsonView.badRequest(res, "O parâmetro index deve ser um número.");
      return;
    }

    const item = list.getAt(index);

    if (item === undefined) {
      JsonView.notFound(res, "Índice inválido para consulta.");
      return;
    }

    StructureView.renderItem(res, "item", item, index);
  }

  public peek(_req: Request, res: Response): void {
    const last = list.peek();

    if (last === undefined) {
      JsonView.notFound(res, "A lista está vazia.");
      return;
    }

    StructureView.renderItem(res, "ultimo", last);
  }

  public getAll(_req: Request, res: Response): void {
    StructureView.renderCollection(res, {
      id: list.getId(),
      name: list.name,
      tamanho: list.getSize(),
      itens: list.getItems(),
    });
  }

  public clear(_req: Request, res: Response): void {
    list.clear();
    StructureView.renderCleared(res, "Lista limpa com sucesso.");
  }
}
