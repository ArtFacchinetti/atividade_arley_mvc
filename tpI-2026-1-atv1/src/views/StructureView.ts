import { Response } from "express";
import { JsonView } from "./JsonView";

type StructureDetails = {
  id: number;
  name: string;
  tamanho: number;
  itens: unknown[];
};

export class StructureView {
  public static renderCreated(res: Response, message: string): void {
    JsonView.created(res, { mensagem: message });
  }

  public static renderCleared(res: Response, message: string): void {
    JsonView.ok(res, { mensagem: message });
  }

  public static renderRemoved(res: Response, removed: unknown, index?: number): void {
    JsonView.ok(res, index === undefined ? { removido: removed } : { removido: removed, indice: index });
  }

  public static renderItem(res: Response, key: string, item: unknown, index?: number): void {
    JsonView.ok(res, index === undefined ? { [key]: item } : { indice: index, [key]: item });
  }

  public static renderCollection(res: Response, details: StructureDetails): void {
    JsonView.ok(res, {
      estrutura: {
        id: details.id,
        name: details.name,
      },
      tamanho: details.tamanho,
      itens: details.itens,
    });
  }
}
