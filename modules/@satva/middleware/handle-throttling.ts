import type { NextFunction, Request, Response } from "express";

export async function handleRequestThrottling(req: Request, res: Response, next: NextFunction) {
  try {
    // check if the request should be throtted

    next();
  } catch (error) {
    // auth failed respond to user
    throw new Error("Too many requests! Wait before requesting again");
  }
}
