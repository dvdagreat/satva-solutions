import { Router } from "express";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { AuthRepo } from "./auth.repo";
import { registerUserParameterValidation } from "./validations/register-user-request-validation";

export const AuthRouter = Router();

const controller = new AuthController(new AuthService(new AuthRepo()));

AuthRouter.post("/login", controller.login);

AuthRouter.post("/register", registerUserParameterValidation, controller.register);

// the link sent in the email would be https://domain.com/v1/auth/confirm/:id
AuthRouter.get("/confirm/:id", controller.emailConfirmation);

AuthRouter.post("/refresh", controller.refresh);

AuthRouter.use("/forgot-password", controller.forgotPassword);

AuthRouter.use("/reset-password", controller.resetPassword);
