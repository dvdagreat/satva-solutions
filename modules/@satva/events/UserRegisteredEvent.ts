export type IUserRegisteredEventParams = {
  email: string;
  userId: string;
};

export class UserRegisteredEvent {
  private _email: string;
  public get email() {
    return this._email;
  }

  private _userId: string;
  public get userId() {
    return this._userId;
  }

  constructor(data: IUserRegisteredEventParams) {
    this._email = data?.email;
    this._userId = data?.userId;
  }
}
