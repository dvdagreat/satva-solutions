import type { NextFunction, Request, Response } from "express";
import type { IValidationObject } from "../types";

export async function registerUserParameterValidation(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    syntaxValidation({
      body: req.body,
    });

    semanticValidation({
      body: req.body,
    });
  } catch (error) {
    return next(error);
  }

  next();
}

/**
 * Validate request parameters
 *
 * if field is required or optional
 * if field has data in correct format
 * if field length is correct
 * if field type is correct
 *
 * @param validationObject
 */
function syntaxValidation(validationObject?: IValidationObject) {
  if (!validationObject?.body) {
    throw new Error("Request body is required");
  }

  // validate fields
  // throw error if validation object fails
}

/**
 * Check if the parameters are correct in application's context
 *
 * if parameter A is available parameter B is required. Otherwise parameter B is optional
 * @param validationObject
 */
function semanticValidation(validationObject?: IValidationObject) {
  if (
    !validationObject?.body?.password ||
    !containsRequiredCharacter(validationObject.body.password as string)
  ) {
    // throw error for password
  }

  // continue checking other fields
}

/**
 *
 * Checks password correctness
 *
 * @param password
 * @returns
 */
function containsRequiredCharacter(password: string) {
  // check if password contains 1 number, 1 special character, 1 upper case letter and 1 lower case letter

  // return false if failed

  // return true if passed
  return false;
}
