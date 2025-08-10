import type { NextFunction, Request, Response } from "express";
import type { AuthService } from "./auth.service";
import type { IRegisterUserParams } from "./types";

export class AuthController {
  constructor(private service: AuthService) {}

  public async login(req: Request, res: Response, next: NextFunction) {
    // access request and call the service method
    // return reponse
  }

  public async register(req: Request, res: Response, next: NextFunction) {
    // access request and call the service method
    const params: IRegisterUserParams = {
      email: req.body?.email || "",
      username: req.body?.username || "",
      password: req.body?.password || "",
    };

    const result = await this.service.register();
    // return reponse
    return res.json(result); // or return formatResult(res, 'UserRegistration' result) if we need a specific format of response
  }

  public async emailConfirmation(req: Request, res: Response, next: NextFunction) {
    // access request and call the service method
    // return reponse
  }

  public async refresh(req: Request, res: Response, next: NextFunction) {
    // access request and call the service method
    // return reponse
  }

  public async forgotPassword(req: Request, res: Response, next: NextFunction) {
    // access request and call the service method
    // return reponse
  }

  public async resetPassword(req: Request, res: Response, next: NextFunction) {
    // access request and call the service method
    // return reponse
  }
}
