import { Request, Response, Router } from "express";

export const AuthRouter = Router();

AuthRouter.use((req: Request, res: Response) => {
  // use reverse proxy to pass the request backend service
});
