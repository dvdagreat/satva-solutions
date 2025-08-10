import type { NextFunction, Request, Response } from "express";

export async function authenticateUser(req: Request, res: Response, next: NextFunction) {
  try {
    // get some data token from request
    // send token to authorizer lambda for verification

    next();
  } catch (error) {
    // auth failed respond to user
    throw new Error("Could not authenticate");
  }
}
