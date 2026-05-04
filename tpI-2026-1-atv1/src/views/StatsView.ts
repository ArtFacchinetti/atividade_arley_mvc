import { Response } from "express";
import { JsonView } from "./JsonView";

type StructureStat = {
  id: number;
  name: string;
  tamanho: number;
  tipo: string;
};

export class StatsView {
  public static render(res: Response, totalEstruturasCriadas: number, estruturas: StructureStat[]): void {
    JsonView.ok(res, {
      totalEstruturasCriadas,
      estruturas,
    });
  }
}
