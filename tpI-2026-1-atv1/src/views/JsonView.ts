import { Response } from "express";

export class JsonView {
  public static render(res: Response, status: number, payload: unknown): void {
    res.status(status).json(payload);
  }

  public static ok(res: Response, payload: unknown): void {
    JsonView.render(res, 200, payload);
  }

  public static created(res: Response, payload: unknown): void {
    JsonView.render(res, 201, payload);
  }

  public static badRequest(res: Response, message: string): void {
    JsonView.render(res, 400, { erro: message });
  }

  public static notFound(res: Response, message: string): void {
    JsonView.render(res, 404, { erro: message });
  }
}
