import type { NextFunction, Request, Response } from "express";

export async function checkPermissions(req: Request, res: Response, next: NextFunction) {
  try {
    // fetch basic user details from user from database
    // check if user is eligible to use current resource

    next();
  } catch (error) {
    // auth failed respond to user
    throw new Error("Cannot access this Resource");
  }
}
