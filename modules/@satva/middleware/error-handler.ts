import { NextFunction, Request, Response } from "express";

export async function ErrorHandler(error: Error, req: Request, res: Response, next: NextFunction) {
  switch (error) {
    // ... other cases

    default:
      return;
  }
}
