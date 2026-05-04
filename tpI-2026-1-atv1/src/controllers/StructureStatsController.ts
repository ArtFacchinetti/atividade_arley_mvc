import { Request, Response } from "express";
import { getStructureStats } from "../models/instances";
import { StatsView } from "../views/StatsView";

export class StructureStatsController {
  public getStats(_req: Request, res: Response): void {
    const stats = getStructureStats();
    StatsView.render(res, stats.totalEstruturasCriadas, stats.estruturas);
  }
}
