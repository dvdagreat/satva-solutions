import { Request, Response, Router } from "express";
import { authenticateUser } from "@satva/middleware/authorizer";
import { checkPermissions } from "@satva/middleware/check-access-permissions";

export const InvoiceRouter = Router();

InvoiceRouter.use(authenticateUser);

InvoiceRouter.use(checkPermissions);

InvoiceRouter.use((req: Request, res: Response) => {
  // use reverse proxy to pass the request backend service
});
