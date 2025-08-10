import { Request, Response, Router } from "express";
import { authenticateUser } from "@satva/middleware/authorizer";
import { checkPermissions } from "@satva/middleware/check-access-permissions";

export const CustomerRouter = Router();

CustomerRouter.use(authenticateUser);

CustomerRouter.use(checkPermissions);

CustomerRouter.use((req: Request, res: Response) => {
  // use reverse proxy to pass the request backend service
});
