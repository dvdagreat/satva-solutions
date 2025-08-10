export type IValidationObject = {
  headers?: Record<string, unknown>;
  body?: Record<string, unknown>;
  query?: Record<string, unknown>;
  pathParams?: Record<string, unknown>;
};

export type IRegisterUserParams = {
  email: string;
  username: string;
  password: string;
};
