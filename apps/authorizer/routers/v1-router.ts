import { Router } from "express";
import { AuthRouter } from "../modules/auth/auth.router";

export const V1Router = Router();

V1Router.use(AuthRouter);
